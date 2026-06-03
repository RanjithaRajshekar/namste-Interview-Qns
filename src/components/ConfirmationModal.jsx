import { useState } from "react";

function ConfirmationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [actionState, setActionState] = useState("");

  function handleConfirm() {
    setActionState("confirmed");
    setIsOpen(false);
  }
  function handleCancel() {
    setActionState("canceled");
    setIsOpen(false);
  }

  return (
    <div>
      <div className="modal-container">
        <button
          className="open-modal-btn"
          data-testid="open-modal-button"
          onClick={() => setIsOpen(true)}
        >
          Open Confirmation Modal
        </button>
        {isOpen && (
          <div data-testid="confirmation-model" className="modal-backdrop">
            <div className="modal-box">
              <h2 className="modal-title" data-testid="modal-title">
                Confirm Action
              </h2>
              <p className="modal-message" data-testid="modal-message">
                Are you sure you want to proceed?
              </p>

              <div className="modal-buttons">
                <button
                  className="confirm-btn"
                  data-testid="confirm-button"
                  onClick={handleConfirm}
                >
                  Confirm
                </button>
                <button
                  className="cancel-btn"
                  data-testid="cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {actionState && (
          <div className="action-status">
            Action status message here : {actionState}
          </div>
        )}
      </div>
    </div>
  );
}

export default ConfirmationModal;
