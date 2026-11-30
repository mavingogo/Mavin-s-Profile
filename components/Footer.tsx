import { profile } from "@/data/profileData";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <p>
        {profile.name}, {profile.location}
      </p>
    </footer>
  );
}
