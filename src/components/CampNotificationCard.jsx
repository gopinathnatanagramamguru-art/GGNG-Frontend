import React, { useState } from 'react';
import { Bell, ExternalLink } from 'lucide-react';
import { CAMP_NOTIFICATION } from '../config/campNotification';

const CampNotificationCard = () => {
  const [linkPending, setLinkPending] = useState(false);
  const hasFormLink = Boolean(CAMP_NOTIFICATION.googleFormUrl);

  return (
    <div style={styles.card} className="card-hover home-notification-card">
      <div style={styles.left} className="home-notification-left">
        <div style={styles.iconBox}>
          <Bell size={28} color="var(--primary-color)" />
        </div>
        <div style={styles.body} className="home-notification-body">
          <span style={styles.badge}>{CAMP_NOTIFICATION.badge}</span>
          <h3 style={styles.title} className="home-notification-title">
            {CAMP_NOTIFICATION.title}
          </h3>
          <p style={styles.highlight}>{CAMP_NOTIFICATION.popupMessage}</p>
          <p style={styles.text}>{CAMP_NOTIFICATION.subtitle}</p>
          {linkPending && !hasFormLink && (
            <p style={styles.pending}>
              Google Form registration link will be updated shortly.
            </p>
          )}
        </div>
      </div>

      <div style={styles.action} className="home-notification-action">
        {hasFormLink ? (
          <a
            href={CAMP_NOTIFICATION.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary home-notification-btn"
            style={styles.btn}
          >
            <span>{CAMP_NOTIFICATION.ctaLabel}</span>
            <ExternalLink size={16} />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setLinkPending(true)}
            className="btn btn-primary home-notification-btn"
            style={styles.btn}
          >
            <span>{CAMP_NOTIFICATION.ctaLabel}</span>
            <ExternalLink size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'var(--bg-card)',
    borderRadius: 'var(--radius-md)',
    border: '2px solid var(--accent-color)',
    boxShadow: 'var(--shadow-md)',
    padding: '2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.5rem',
    flexWrap: 'wrap',
  },
  left: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1.25rem',
    flex: '1 1 260px',
    minWidth: 0,
  },
  iconBox: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-alt)',
    border: '2px dashed var(--accent-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    minWidth: 0,
  },
  badge: {
    display: 'inline-block',
    width: 'fit-content',
    backgroundColor: 'rgba(212, 175, 55, 0.18)',
    color: 'var(--primary-dark)',
    border: '1px solid var(--accent-color)',
    borderRadius: '999px',
    padding: '0.2rem 0.75rem',
    fontSize: '0.72rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
  },
  title: {
    fontSize: '1.5rem',
    color: 'var(--primary-dark)',
  },
  highlight: {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--primary-color)',
  },
  text: {
    fontSize: '0.95rem',
    color: 'var(--text-light)',
    lineHeight: '1.6',
  },
  pending: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--primary-color)',
    marginTop: '0.25rem',
  },
  action: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  btn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    whiteSpace: 'nowrap',
  },
};

export default CampNotificationCard;
