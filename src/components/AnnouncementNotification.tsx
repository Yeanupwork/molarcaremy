import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import notificationImage from "@/assets/mims-notification.jpg";

const AnnouncementNotification = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(pathname === "/");

  return (
    <Dialog open={open && pathname === "/"} onOpenChange={setOpen}>
      <DialogContent className="w-[min(calc(100vw_-_2rem),36rem,calc(86svh_*_768_/_817))] max-w-none gap-0 overflow-hidden rounded-lg border-0 p-0 sm:max-w-none [&>button]:right-1 [&>button]:top-1 [&>button]:flex [&>button]:h-8 [&>button]:w-8 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:bg-background [&>button]:text-foreground [&>button]:opacity-100">
        <DialogTitle className="sr-only">MolarCare RinseGard: Recognition by MIMS</DialogTitle>
        <DialogDescription className="sr-only">View the MIMS recognition announcement in Stories.</DialogDescription>
        <Link
          to="/stories/announcement?announcement=8"
          aria-label="Read the MIMS recognition announcement in Stories"
          onClick={() => setOpen(false)}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <img
            src={notificationImage}
            alt="MolarCare RinseGard recognition by MIMS"
            width={768}
            height={817}
            className="block h-auto w-full"
          />
        </Link>
      </DialogContent>
    </Dialog>
  );
};

export default AnnouncementNotification;