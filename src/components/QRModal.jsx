import { Modal } from "@/components/ui/modal";
import QRCodePanel from "./QRCodePanel";
import { truncate } from "@/lib/format";

export default function QRModal({ link, open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="QR code"
      description={link ? truncate(link.redirectURL, 60) : ""}
      size="sm"
    >
      {link && <QRCodePanel value={link.shortUrl} />}
    </Modal>
  );
}
