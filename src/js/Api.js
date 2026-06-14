class Api {
    constructor(baseUrl = 'http://localhost:8080') {
        this.baseUrl = baseUrl;
    }

    request(method, params = {}) {
        const url = new URL(`${this.baseUrl}/?method=${method}`);
        Object.keys(params).forEach(key => {
            url.searchParams.append(key, params[key]);
        });

        return fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(response => {
            if (response.status === 204) {
                return null;
            }
            return response.json();
        });
    }

    post(method, data) {
        const url = new URL(`${this.baseUrl}/?method=${method}`);

        return fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        }).then(response => {
            if (response.status === 204) {
                return null;
            }
            return response.json();
        });
    }

    getAllTickets() {
        return this.request('allTickets');
    }

    getTicketById(id) {
        return this.request('ticketById', { id });
    }

    createTicket(name, description, status = false) {
        return this.post('createTicket', { name, description, status });
    }

    updateTicket(id, name, description, status) {
        return this.post('updateById', { id, name, description, status });
    }

    deleteTicket(id) {
        return this.request('deleteById', { id });
    }
}

module.exports = Api;