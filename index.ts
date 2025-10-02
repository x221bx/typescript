
class User {
    name: string;
    email: string;

    constructor(name: string, email: string) {
        this.name = name;
        this.email = email;
    }

    getDetails(): string {
        return `name: ${this.name} ${this.email} ${this.name}`;
    }

    updateEmail(newEmail: string): void {
        this.email = newEmail;
    }
}


// Create User instances
const user1 = new User("Ahmad Zain", "ahmad@example.com");
console.log(user1.getDetails()); // Log details

const user2 = new User("Sara Ahmed", "sara@example.com");
console.log(user2.getDetails()); // Before update
user2.updateEmail("sara.new@example.com");
console.log(user2.getDetails()); // After update

const user3 = new User("Omar Khaled", "omar@example.com");
console.log(user3.getDetails()); // Log details
