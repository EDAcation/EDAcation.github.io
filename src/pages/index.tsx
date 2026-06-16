import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

import { Icon } from '@iconify/react';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const [isOverlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    if (!isOverlayOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOverlayOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOverlayOpen]);

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroInner}>
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Browse docs
            </Link>
            <button
              className="button button--outline button--lg"
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isOverlayOpen}
              aria-controls="try-it-overlay">
              Try it out
            </button>
          </div>
        </div>
      </div>
      {isOverlayOpen && (
        <div
          className={styles.overlayBackdrop}
          onClick={() => setOverlayOpen(false)}
          role="presentation">
          <div
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-labelledby="try-it-overlay-title"
            id="try-it-overlay"
            onClick={(event) => event.stopPropagation()}>
            <div className={styles.overlayHeader}>
              <Heading as="h2" id="try-it-overlay-title">
                Open the example project
              </Heading>
              <button
                className={styles.overlayClose}
                type="button"
                onClick={() => setOverlayOpen(false)}
                aria-label="Close">
                <Icon icon="material-symbols:close-rounded" />
              </button>
            </div>
            <p className={styles.overlayBody}>
              EDAcation can be run in a Web browser or in your local VS Code installation. Which would you like to try?
            </p>
            <div className={styles.overlayActions}>
              <div className={styles.secondaryActions}>
                <a
                  className={clsx('button button--primary', styles.optionButton, styles.mainOption)}
                  href="vscode://vscode.git/clone?url=https://github.com/edacation/example-project">
                  Open in VS Code
                </a>
                <a
                  className={clsx('button button--primary', styles.optionButton, styles.mainOption)}
                  href="vscodium://vscode.git/clone?url=https://github.com/edacation/example-project">
                  Open in VSCodium
                </a>
              </div>
              <Link
                className={clsx(
                  'button button--primary',
                  styles.optionButton,
                  styles.mainOption
                )}
                to="https://vscode.dev/github/EDAcation/example-project">
                Open in browser
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
