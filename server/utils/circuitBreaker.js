/**
 * 🛡️ Circuit Breaker Pattern
 * Prevents cascading failures by stopping calls to a failing service.
 */
class CircuitBreaker {
    constructor(request, options = {}) {
        this.request = request;
        this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
        this.failureThreshold = options.failureThreshold || 3;
        this.failureCount = 0;
        this.nextAttempt = Date.now();
        this.timeout = options.timeout || 5000;
    }

    async fire(...args) {
        if (this.state === 'OPEN') {
            if (Date.now() > this.nextAttempt) {
                this.state = 'HALF_OPEN';
            } else {
                throw new Error('Service currently unavailable (Circuit Open)');
            }
        }

        try {
            const response = await this.request(...args);
            this.success();
            return response;
        } catch (error) {
            this.fail();
            throw error;
        }
    }

    success() {
        this.failureCount = 0;
        this.state = 'CLOSED';
    }

    fail() {
        this.failureCount++;
        if (this.failureCount >= this.failureThreshold) {
            this.state = 'OPEN';
            this.nextAttempt = Date.now() + this.timeout;
            console.warn('⚠️ Circuit Breaker: Service is failing. Tripping circuit to OPEN.');
        }
    }
}

module.exports = CircuitBreaker;
