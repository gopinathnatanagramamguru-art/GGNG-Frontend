import React, { useEffect, useState } from 'react';
import { Bell, Download, ExternalLink, Sparkles, X } from 'lucide-react';
import { CAMP_NOTIFICATION, CAMP_PDF_NOTIFICATION } from '../config/campNotification';

const NotificationPopup = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [linkPendingNotice, setLinkPendingNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const hasFormLink = Boolean(CAMP_NOTIFICATION.googleFormUrl);

  const handlePendingClick = (event) => {
    if (!hasFormLink) {
      event.preventDefault();
      setLinkPendingNotice(true);
    }
  };

  return (
    <div
      style={styles.overlay}
      className="notification-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="camp-popup-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        style={styles.modal}
        className="animate-scale-in notification-popup-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div style={styles.topAccent} />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          style={styles.closeIconBtn}
          aria-label="Close notification"
          title="Close"
        >
          <X size={20} />
        </button>

        <div style={styles.iconWrap} className="notification-popup-icon">
          <Bell size={26} color="var(--primary-color)" />
        </div>

        <span style={styles.badge}>
          <Sparkles size={14} />
          <span>{CAMP_NOTIFICATION.badge}</span>
        </span>

        <h2 id="camp-popup-title" style={styles.title} className="notification-popup-title">
          {CAMP_NOTIFICATION.popupMessage}
        </h2>

        <p style={styles.subtitle} className="notification-popup-subtitle">
          {CAMP_NOTIFICATION.subtitle}
        </p>

        {linkPendingNotice && !hasFormLink && (
          <p style={styles.pendingNote}>
            Google Form registration link will be updated shortly.
          </p>
        )}

        <div style={styles.actions} className="notification-popup-actions">
          {hasFormLink ? (
            <a
              href={CAMP_NOTIFICATION.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary notification-popup-btn"
              style={styles.registerBtn}
            >
              <span>{CAMP_NOTIFICATION.ctaLabel}</span>
              <ExternalLink size={16} />
            </a>
          ) : (
            <button
              type="button"
              onClick={handlePendingClick}
              className="btn btn-primary notification-popup-btn"
              style={styles.registerBtn}
            >
              <span>{CAMP_NOTIFICATION.ctaLabel}</span>
              <ExternalLink size={16} />
            </button>
          )}

          <a
            href={CAMP_PDF_NOTIFICATION.fileUrl}
            download={CAMP_PDF_NOTIFICATION.downloadName}
            className="btn btn-accent notification-popup-btn"
            style={styles.registerBtn}
          >
            <span>Download Notification</span>
            <Download size={16} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn btn-outline notification-popup-btn"
            style={styles.closeTextBtn}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    backgroundColor: 'rgba(28, 10, 12, 0.72)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.25rem',
  },
  modal: {
    position: 'relative',
    width: '100%',
    maxWidth: '540px',
    maxHeight: 'calc(100dvh - 2rem)',
    overflowX: 'hidden',
    overflowY: 'auto',
    WebkitOverflowScrolling: 'touch',
    backgroundColor: 'var(--bg-card)',
    borderRadius: 'var(--radius-md)',
    border: '2px solid var(--accent-color)',
    boxShadow: '0 24px 48px rgba(0, 0, 0, 0.32)',
    padding: '2.5rem 2rem 2rem',
    textAlign: 'center',
  },
  topAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '6px',
    background: 'linear-gradient(90deg, var(--primary-dark), var(--accent-color), var(--primary-dark))',
  },
  closeIconBtn: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    width: '36px',
    height: '36px',
    padding: 0,
    borderRadius: '50%',
    backgroundColor: 'var(--bg-alt)',
    color: 'var(--primary-dark)',
    border: '1px solid var(--border-color)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  iconWrap: {
    width: '64px',
    height: '64px',
    margin: '0 auto 1rem',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-alt)',
    border: '2px dashed var(--accent-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    backgroundColor: 'rgba(212, 175, 55, 0.18)',
    color: 'var(--primary-dark)',
    border: '1px solid var(--accent-color)',
    borderRadius: '999px',
    padding: '0.25rem 0.85rem',
    fontSize: '0.78rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '0.9rem',
  },
  title: {
    fontSize: 'clamp(1.25rem, 4vw, 1.65rem)',
    color: 'var(--primary-dark)',
    marginBottom: '0.75rem',
    lineHeight: '1.35',
    overflowWrap: 'break-word',
  },
  subtitle: {
    fontSize: '0.98rem',
    color: 'var(--text-light)',
    lineHeight: '1.6',
    marginBottom: '1.25rem',
  },
  pendingNote: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--primary-color)',
    backgroundColor: 'var(--bg-alt)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-sm)',
    padding: '0.6rem 0.9rem',
    marginBottom: '1.15rem',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.85rem',
    flexWrap: 'wrap',
  },
  registerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  closeTextBtn: {
    minWidth: '100px',
  },
};

export default NotificationPopup;
