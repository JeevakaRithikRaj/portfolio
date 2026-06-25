import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Inbox, LogOut, RefreshCw, User, Calendar, ArrowLeft, Lock, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import { googleSignIn, logout, getAccessToken, initAuth } from '../lib/firebase';
import { User as AuthUser } from 'firebase/auth';

interface GmailMessageHeader {
  name: string;
  value: string;
}

interface GmailMessage {
  id: string;
  threadId: string;
  snippet: string;
  payload?: {
    headers: GmailMessageHeader[];
    body?: {
      size: number;
      data?: string;
    };
  };
}

interface ParsedEmail {
  id: string;
  sender: string;
  subject: string;
  date: string;
  snippet: string;
  body: string;
}

// Helper to base64url encode standard MIME string (RFC 4648)
function base64urlEncode(str: string): string {
  return btoa(
    encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    )
  )
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export default function GmailPortal() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [emails, setEmails] = useState<ParsedEmail[]>([]);
  const [isLoadingEmails, setIsLoadingEmails] = useState(false);
  const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');
  const [selectedEmail, setSelectedEmail] = useState<ParsedEmail | null>(null);

  // Compose Message form state
  const [composeTo, setComposeTo] = useState('jeevakarithikraj321@gmail.com'); // Default to portfolio owner
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Track mounting to register auth listeners safely
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsLoadingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsLoadingAuth(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch emails when authenticated
  useEffect(() => {
    if (token) {
      fetchInbox();
    }
  }, [token]);

  const handleLogin = async () => {
    setIsLoadingAuth(true);
    setApiError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setApiError(err?.message || 'Authentication failed. Please check your network and pop-up blocker configuration.');
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setNeedsAuth(true);
      setEmails([]);
      setSelectedEmail(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const parseHeaders = (headers: GmailMessageHeader[]) => {
    const fromHeader = headers.find(h => h.name.toLowerCase() === 'from')?.value || 'Unknown Sender';
    const subjectHeader = headers.find(h => h.name.toLowerCase() === 'subject')?.value || '(No Subject)';
    const dateHeader = headers.find(h => h.name.toLowerCase() === 'date')?.value || '';
    
    // Format human readable date
    let formattedDate = dateHeader;
    try {
      const parsedDate = new Date(dateHeader);
      if (!isNaN(parsedDate.getTime())) {
        formattedDate = parsedDate.toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
    } catch (_) {}

    return { sender: fromHeader, subject: subjectHeader, date: formattedDate };
  };

  const fetchInbox = async () => {
    if (!token) return;
    setIsLoadingEmails(true);
    setApiError(null);
    try {
      // 1. Get list of message IDs from Gmail API
      const response = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=8&q=${encodeURIComponent(searchQuery)}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired, require re-authentication
          setNeedsAuth(true);
          return;
        }
        throw new Error('Could not retrieve emails list from Gmail API');
      }

      const listData = await response.json();
      
      if (!listData.messages || listData.messages.length === 0) {
        setEmails([]);
        setIsLoadingEmails(false);
        return;
      }

      // 2. Fetch full detail for each message concurrently
      const detailPromises = listData.messages.map(async (msg: { id: string }) => {
        const detailResponse = await fetch(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!detailResponse.ok) return null;
        return detailResponse.json();
      });

      const rawDetails = await Promise.all(detailPromises);
      const parsedList: ParsedEmail[] = rawDetails
        .filter((raw): raw is GmailMessage => raw !== null)
        .map(raw => {
          const { sender, subject, date } = parseHeaders(raw.payload?.headers || []);
          
          // Decode email body content if available
          let body = 'No message content available.';
          if (raw.payload?.body?.data) {
            try {
              body = decodeURIComponent(
                escape(atob(raw.payload.body.data.replace(/-/g, '+').replace(/_/g, '/')))
              );
            } catch (_) {}
          }

          return {
            id: raw.id,
            sender,
            subject,
            date,
            snippet: raw.snippet || '',
            body: body || raw.snippet
          };
        });

      setEmails(parsedList);
    } catch (err: any) {
      console.error('Error fetching Inbox:', err);
      // Don't show generic error to make it robust
      setApiError('Unable to sync Gmail messages. Make sure popups and third-party cookies are allowed.');
    } finally {
      setIsLoadingEmails(false);
    }
  };

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    
    // Safety check - require confirmation for mutating actions
    const confirmSend = window.confirm(`Confirm sending this email to ${composeTo}?`);
    if (!confirmSend) return;

    setIsSending(true);
    setSendError(null);
    setSendSuccess(false);

    try {
      // Build RFC-2822 standard email headers & body
      const emailContent = [
        `To: ${composeTo}`,
        `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(composeSubject)))}?=`,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset="utf-8"',
        'Content-Transfer-Encoding: 7bit',
        '',
        composeBody
      ].join('\r\n');

      const encodedEmail = base64urlEncode(emailContent);

      const response = await fetch(
        'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            raw: encodedEmail
          })
        }
      );

      if (!response.ok) {
        throw new Error('Gmail API failed to deliver the email message.');
      }

      setSendSuccess(true);
      setComposeSubject('');
      setComposeBody('');
      
      // Auto return to Inbox after success
      setTimeout(() => {
        setSendSuccess(false);
        setActiveTab('inbox');
        fetchInbox();
      }, 3000);

    } catch (err: any) {
      console.error('Send error:', err);
      setSendError(err?.message || 'Failed to trigger send event via Gmail.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-white/[0.01] border border-white/5 p-6 sm:p-8 rounded-2xl relative shadow-xl overflow-hidden min-h-[500px] flex flex-col">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-[#e2b43b]/5 blur-2xl pointer-events-none" />

      {/* Top Bar Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#e2b43b]/10 rounded-xl text-[#e2b43b]">
            <Mail size={20} />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">Gmail Integration</h3>
            <p className="text-[10px] font-mono font-bold text-[#e2b43b] tracking-wider uppercase">Direct API Power</p>
          </div>
        </div>

        {/* User Session Info */}
        {!needsAuth && user && (
          <div className="flex items-center gap-3 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-xl text-xs">
            <div className="flex flex-col text-right">
              <span className="text-white font-medium truncate max-w-[120px]">{user.displayName || 'Sender Hub'}</span>
              <span className="text-[10px] text-gray-500 truncate max-w-[150px]">{user.email}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition-all"
              title="Sign Out"
            >
              <LogOut size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {isLoadingAuth ? (
        <div className="flex-grow flex flex-col items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-[#e2b43b] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs font-mono text-gray-500">Checking Google Auth State...</p>
        </div>
      ) : needsAuth ? (
        <div className="flex-grow flex flex-col items-center justify-center text-center py-10 px-4">
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-full mb-6 relative">
            <Lock size={32} className="text-[#e2b43b]/60" />
            <div className="absolute inset-0 bg-[#e2b43b]/5 rounded-full animate-pulse" />
          </div>
          <h4 className="font-display font-bold text-base text-white mb-2">Connect Your Gmail Handle</h4>
          <p className="font-sans text-xs text-gray-400 max-w-sm leading-relaxed mb-6">
            Safely authorize temporary in-memory access to your Gmail. Send professional inquiries straight from your own account instantly without any mailto pop-ups!
          </p>
          
          {apiError && (
            <div className="w-full max-w-md bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl mb-6 flex items-start gap-2 text-left">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          {/* Official Google Button Style */}
          <button 
            onClick={handleLogin}
            className="flex items-center gap-3 bg-white text-black font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-white/5 hover:-translate-y-0.5"
          >
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            </svg>
            Connect with Google
          </button>
        </div>
      ) : (
        <div className="flex-grow flex flex-col">
          {/* Tabs header & Actions */}
          <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2.5 mb-5 overflow-x-auto no-scrollbar">
            <div className="flex gap-2">
              <button
                onClick={() => { setActiveTab('inbox'); setSelectedEmail(null); }}
                className={`flex items-center gap-2 px-4 py-2 font-display font-semibold text-xs tracking-wider uppercase rounded-xl transition-all ${activeTab === 'inbox' ? 'bg-[#e2b43b] text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <Inbox size={14} /> Inbox
              </button>
              <button
                onClick={() => { setActiveTab('compose'); setSelectedEmail(null); }}
                className={`flex items-center gap-2 px-4 py-2 font-display font-semibold text-xs tracking-wider uppercase rounded-xl transition-all ${activeTab === 'compose' ? 'bg-[#e2b43b] text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <Plus size={14} /> Compose
              </button>
            </div>

            {activeTab === 'inbox' && !selectedEmail && (
              <div className="flex items-center gap-1.5 self-end">
                <input
                  type="text"
                  placeholder="Keyword Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchInbox()}
                  className="bg-white/[0.02] border border-white/5 rounded-xl px-2.5 py-1 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#e2b43b] transition-all w-28 sm:w-36"
                />
                <button
                  onClick={fetchInbox}
                  disabled={isLoadingEmails}
                  className="p-2 bg-white/5 hover:bg-[#e2b43b]/10 text-[#e2b43b] rounded-xl transition-all disabled:opacity-40"
                  title="Refresh Mailbox"
                >
                  <RefreshCw size={13} className={isLoadingEmails ? 'animate-spin' : ''} />
                </button>
              </div>
            )}
          </div>

          {/* Tab Pages */}
          <div className="flex-grow flex flex-col justify-start">
            <AnimatePresence mode="wait">
              {activeTab === 'inbox' ? (
                selectedEmail ? (
                  /* Detail Reading page */
                  <motion.div
                    key="email-detail"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex flex-col gap-4 text-xs sm:text-sm"
                  >
                    <button
                      onClick={() => setSelectedEmail(null)}
                      className="flex items-center gap-1.5 text-[#e2b43b] font-mono text-xs hover:underline mb-2 w-fit bg-white/5 px-2.5 py-1 rounded-lg"
                    >
                      <ArrowLeft size={12} /> Back to Inbox
                    </button>
                    
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <div>
                        <div className="text-[10px] font-mono text-[#e2b43b] uppercase">Subject</div>
                        <div className="font-display font-bold text-base text-white">{selectedEmail.subject}</div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/5">
                        <div className="flex gap-2 items-center">
                          <User size={13} className="text-[#e2b43b]/70" />
                          <div className="truncate">
                            <span className="text-gray-500">From: </span>
                            <span className="font-mono text-white text-xs">{selectedEmail.sender}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 items-center sm:justify-end">
                          <Calendar size={13} className="text-[#e2b43b]/70" />
                          <div>
                            <span className="text-gray-500">Date: </span>
                            <span className="font-sans text-white font-medium">{selectedEmail.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-white/[0.01] border border-white/5 min-h-[150px] whitespace-pre-wrap font-sans text-gray-300 leading-relaxed max-h-[300px] overflow-y-auto">
                      {selectedEmail.body}
                    </div>
                  </motion.div>
                ) : (
                  /* Listing page */
                  <motion.div
                    key="email-list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-2.5 flex-grow"
                  >
                    {isLoadingEmails ? (
                      <div className="flex-grow flex flex-col items-center justify-center py-16">
                        <div className="w-6 h-6 border-2 border-[#e2b43b] border-t-transparent rounded-full animate-spin mb-3" />
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Retrieving Messages...</p>
                      </div>
                    ) : emails.length > 0 ? (
                      emails.map(email => (
                        <div
                          key={email.id}
                          onClick={() => setSelectedEmail(email)}
                          className="flex justify-between items-start gap-4 p-3.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-[#e2b43b]/20 transition-all cursor-pointer group"
                        >
                          <div className="min-w-0 flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-sans text-xs font-bold text-[#e2b43b] truncate max-w-[150px]">{email.sender.split(' <')[0]}</span>
                              <span className="text-[9px] font-mono text-gray-600 block shrink-0">{email.date}</span>
                            </div>
                            <h5 className="font-display font-semibold text-xs text-white truncate max-w-[280px] group-hover:text-[#e2b43b] transition-colors">{email.subject}</h5>
                            <p className="font-sans text-[11px] text-gray-500 line-clamp-1 mt-0.5">{email.snippet}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-16 text-gray-500 font-sans text-xs">
                        No messages found in your inbox selection.
                      </div>
                    )}
                  </motion.div>
                )
              ) : (
                /* Compose page */
                <motion.form
                  key="email-compose"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSendMessage}
                  className="flex flex-col gap-4 text-xs sm:text-sm"
                >
                  {/* Recipient Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">To (Recipient)</label>
                    <input
                      type="email"
                      required
                      value={composeTo}
                      onChange={(e) => setComposeTo(e.target.value)}
                      placeholder="inquiry@example.com"
                      className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] focus:outline-none transition-all"
                    />
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">MIME Subject</label>
                    <input
                      type="text"
                      required
                      value={composeSubject}
                      onChange={(e) => setComposeSubject(e.target.value)}
                      placeholder="Collaborative projects inquiry"
                      className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] focus:outline-none transition-all"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">MIME Body Payload</label>
                    <textarea
                      required
                      rows={6}
                      value={composeBody}
                      onChange={(e) => setComposeBody(e.target.value)}
                      placeholder="Specify your message specifications..."
                      className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {sendError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-2.5 rounded-xl flex items-center gap-2 text-xs">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{sendError}</span>
                    </div>
                  )}

                  {sendSuccess && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2.5 rounded-xl flex items-center gap-2 text-xs">
                      <CheckCircle size={14} className="shrink-0" />
                      <span>Mail sent successfully via Gmail API! Returning to Inbox...</span>
                    </div>
                  )}

                  {/* Send Action Trigger */}
                  <button
                    type="submit"
                    disabled={isSending || sendSuccess}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#e2b43b] to-[#c59624] text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#e2b43b]/20 disabled:opacity-40"
                  >
                    {isSending ? (
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Deliver Envelope <Send size={13} />
                      </>
                    )}
                  </button>

                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
