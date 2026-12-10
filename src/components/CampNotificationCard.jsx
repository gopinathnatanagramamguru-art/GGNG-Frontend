import React, { useState } from 'react';
import { Bell, Download, ExternalLink, FileText } from 'lucide-react';
import { CAMP_NOTIFICATION, CAMP_PDF_NOTIFICATION } from '../config/campNotification';

const CampNotificationCard = () => {
  const [linkPending, setLinkPending] = useState(false);
  const hasFormLink = Boolean(CAMP_NOTIFICATION.googleFormUrl);

  const notifications = [
    {
      id: CAMP_PDF_NOTIFICATION.id,
      badge: CAMP_PDF_NOTIFICATION.badge,
      title: CAMP_PDF_NOTIFICATION.title,
      highlight: CAMP_PDF_NOTIFICATION.highlight,
      subtitle: CAMP_PDF_NOTIFICATION.subtitle,
      ctaLabel: CAMP_PDF_NOTIFICATION.ctaLabel,
      href: CAMP_PDF_NOTIFICATION.fileUrl,
      downloadName: CAMP_PDF_NOTIFICATION.downloadName,
      icon: 'pdf',
    },
    {
      id: 'katharsis-camp',
      badge: CAMP_NOTIFICATION.badge,
      title: CAMP_NOTIFICATION.title,
      highlight: CAMP_NOTIFICATION.popupMessage,
      subtitle: CAMP_NOTIFICATION.subtitle,
      ctaLabel: CAMP_NOTIFICATION.ctaLabel,
      href: hasFormLink ? CAMP_NOTIFICATION.googleFormUrl : '',
      external: true,
      icon: 'bell',
    },
  ];

  return (
    <div style={styles.list}>
      {notifications.map((item) => {
        const IconComponent = item.icon === 'pdf' ? FileText : Bell;
        const ActionIcon = item.icon === 'pdf' ? Download : ExternalLink;

        return (
          <div key={item.id} style={styles.card} className="card-hover home-notification-card">
            <div style={styles.left} className="home-notification-left">
              <div style={styles.iconBox}>
                <IconComponent size={28} color="var(--primary-color)" />
              </div>
              <div style={styles.body} className="home-notification-body">
                <span style={styles.badge}>{item.badge}</span>
                <h3 style={styles.title} className="home-notification-title">
                  {item.title}
                </h3>
                <p style={styles.highlight}>{item.highlight}</p>
                <p style={styles.text}>{item.subtitle}</p>
                {item.id === 'katharsis-camp' && linkPending && !hasFormLink && (
                  <p style={styles.pending}>
                    Google Form registration link will be updated shortly.
                  </p>
                )}
              </div>
            </div>

            <div style={styles.action} className="home-notification-action">
              {item.href ? (
                <a
                  href={item.href}
                  download={item.downloadName || undefined}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="btn btn-primary home-notification-btn"
                  style={styles.btn}
                >
                  <span>{item.ctaLabel}</span>
                  <ActionIcon size={16} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setLinkPending(true)}
                  className="btn btn-primary home-notification-btn"
                  style={styles.btn}
                >
                  <span>{item.ctaLabel}</span>
                  <ActionIcon size={16} />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const styles = {
  list: {
    maxWidth: '900px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  card: {
    width: '100%',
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
