import type { Metadata } from "next";
import Link from "next/link";
import styles from "../cassandra/legal.module.scss";

export const metadata: Metadata = {
  title: "Cassandra – privacy policy",
  description: "Privacy policy of Cassandra, a private personal assistant run by Tiago Teixeira.",
};

export default function CassandraPrivacy() {
  return (
    <main className={styles.page}>
      <h1>Cassandra – Privacy Policy</h1>
      <p>
        <Link href="/cassandra">Cassandra</Link> is a private assistant used only by its owner, Tiago Teixeira, and
        people he explicitly authorises.
      </p>

      <h2>Data accessed</h2>
      <ul>
        <li>
          Google Calendar events of the owner&apos;s calendar (scope <code>calendar.events</code>): read to build
          summaries and answer questions; created or changed only at the owner&apos;s request.
        </li>
        <li>
          Google Drive (scope <code>drive.file</code>): only files Cassandra itself creates, i.e. attachments the owner
          sends. Cassandra cannot see other Drive files.
        </li>
      </ul>

      <h2>How data is used and stored</h2>
      <ul>
        <li>
          Data is processed on the owner&apos;s home server. Message text and attachments are sent to an AI provider
          (Anthropic) only to interpret the request.
        </li>
        <li>
          Chat history is kept on the server for at most 30 days. Google tokens are stored on the server and never
          shared.
        </li>
        <li>Data is not sold, shared with third parties, or used for advertising.</li>
      </ul>
      <p>
        Cassandra&apos;s use and transfer of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2>Revoking access</h2>
      <p>
        Access can be revoked at any time at{" "}
        <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:tiagomaioteixeira@gmail.com">tiagomaioteixeira@gmail.com</a>
      </p>
    </main>
  );
}
