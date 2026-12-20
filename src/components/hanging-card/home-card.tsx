"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Contact, X } from "lucide-react";
import "./home-card.css";
import "./Controls.css";
import "./ProfileCard.css";

const BadgeScene = dynamic(() => import("./BadgeScene"), { ssr: false });
const desktop = "(min-width: 1024px) and (min-height: 560px)";

function subscribe(listener: () => void) {
  const query = window.matchMedia(desktop);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export function HomeCard() {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => false,
  );

  return (
    <aside className="home-card" aria-label="Interactive profile card">
      {wide ? (
        <BadgeScene />
      ) : (
        <Dialog.Root>
          <Dialog.Trigger className="open-badge">
            <Contact size={17} aria-hidden /> Card
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-background" />
            <Dialog.Content
              className="fixed inset-0 z-50 bg-background"
              aria-describedby={undefined}
              onEscapeKeyDown={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest("#badge-controls")
                ) {
                  event.preventDefault();
                }
              }}
            >
              <Dialog.Title className="sr-only">Karan’s profile card</Dialog.Title>
              <Dialog.Close className="close-badge" aria-label="Close profile card">
                <X size={20} />
              </Dialog.Close>
              <BadgeScene />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </aside>
  );
}
