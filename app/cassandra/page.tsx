import type { Metadata } from "next";
import Link from "next/link";
import styles from "./legal.module.scss";

export const metadata: Metadata = {
  title: "Cassandra – private assistant",
  description: "Cassandra is a private personal assistant run by Tiago Teixeira.",
};

export default function Cassandra() {
  return (
    <main className={styles.page}>
      <h1>Cassandra</h1>
      <p>
        Cassandra is a private personal assistant run by Tiago Teixeira on his own home server. It is used only by
        Tiago (and, later, his family) through WhatsApp and is not offered to the public.
      </p>
      <h2>What it does</h2>
      <ul>
        <li>Sends a daily summary of the owner&apos;s Google Calendar events.</li>
        <li>Creates, updates and deletes events in the owner&apos;s Google Calendar when asked.</li>
        <li>
          Saves images or PDFs the owner sends (posters, tickets) to a &quot;Cassandra&quot; folder in the owner&apos;s
          Google Drive and attaches them to the matching calendar event.
        </li>
        <li>Sends reminders the owner asks for.</li>
      </ul>
      <p>
        <Link href="/cassandra-privacy">Privacy policy</Link>
      </p>
    </main>
  );
}
