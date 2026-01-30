import { Modal as BSModal, Button as BSButton } from "react-bootstrap";

const Modal = ({ title, content, show, onClose }) => (
  <BSModal show={show} onHide={onClose}>
    <BSModal.Header closeButton>
      <BSModal.Title>{title}</BSModal.Title>
    </BSModal.Header>
    <BSModal.Body>{content}</BSModal.Body>
    <BSModal.Footer>
      <BSButton variant="secondary" onClick={onClose}>Close</BSButton>
    </BSModal.Footer>
  </BSModal>
);

export default Modal;
