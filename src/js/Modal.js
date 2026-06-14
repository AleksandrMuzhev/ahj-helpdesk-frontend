class Modal {
    constructor() {
        this.modal = null;
        this.deleteModal = null;
        this.callbacks = {};
    }

    init() {
        this.modal = document.getElementById('modal');
        this.deleteModal = document.getElementById('delete-modal');

        document.querySelector('.modal-close').addEventListener('click', () => this.close());
        document.querySelector('.modal-close-delete').addEventListener('click', () => this.closeDelete());
        document.getElementById('modal-cancel').addEventListener('click', () => this.close());
        document.getElementById('delete-cancel').addEventListener('click', () => this.closeDelete());

        document.getElementById('modal-save').addEventListener('click', () => {
            const name = document.getElementById('ticket-name').value;
            const description = document.getElementById('ticket-description').value;
            if (this.callbacks.onSave) {
                this.callbacks.onSave(name, description);
            }
            this.close();
        });

        document.getElementById('delete-confirm').addEventListener('click', () => {
            if (this.callbacks.onDeleteConfirm) {
                this.callbacks.onDeleteConfirm();
            }
            this.closeDelete();
        });
    }

    open(mode, data = null) {
        const title = document.getElementById('modal-title');
        const nameInput = document.getElementById('ticket-name');
        const descInput = document.getElementById('ticket-description');

        if (mode === 'add') {
            title.textContent = 'Добавление тикета';
            nameInput.value = '';
            descInput.value = '';
        } else {
            title.textContent = 'Редактирование тикета';
            nameInput.value = data.name;
            descInput.value = data.description || '';
        }

        this.modal.classList.add('active');
    }

    close() {
        this.modal.classList.remove('active');
    }

    openDelete() {
        this.deleteModal.classList.add('active');
    }

    closeDelete() {
        this.deleteModal.classList.remove('active');
    }

    setCallbacks(callbacks) {
        this.callbacks = callbacks;
    }
}

module.exports = Modal;