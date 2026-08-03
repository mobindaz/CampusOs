import React, { useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button/Button';
import { useVerifyEmail } from '../hooks/useVerifyEmail';

export const VerifyEmailPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { verifyEmail, isLoading, isSuccess, error } = useVerifyEmail();
  const hasAttempted = useRef(false);

  useEffect(() => {
    document.title = "Verify Email — Campus Life OS";
    if (token && !hasAttempted.current) {
      hasAttempted.current = true;
      verifyEmail({ token });
    }
  }, [token, verifyEmail]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 rounded-2xl w-full max-w-md text-center"
      >
        {!token ? (
          <>
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Invalid Link</h2>
            <p className="text-gray-400 text-sm mb-8">No verification token was provided.</p>
            <Link to="/login"><Button fullWidth>Return to Login</Button></Link>
          </>
        ) : isLoading ? (
          <>
            <Loader2 className="w-16 h-16 text-brand-primary animate-spin mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-2">Verifying your email...</h2>
            <p className="text-gray-400 text-sm">Please wait while we verify your email address.</p>
          </>
        ) : isSuccess ? (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">Email Verified!</h2>
            <p className="text-gray-400 text-sm mb-8">Your email has been successfully verified. You can now log in.</p>
            <Link to="/login"><Button fullWidth>Proceed to Login</Button></Link>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Verification Failed</h2>
            <p className="text-gray-400 text-sm mb-8">
              {error?.message || "The verification link is invalid or has expired."}
            </p>
            <Link to="/login"><Button fullWidth>Return to Login</Button></Link>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default VerifyEmailPage;
