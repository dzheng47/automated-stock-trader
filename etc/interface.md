class User:
    def __init__(self, name: str, email: str):
        self.name = name
        self.email = email

    def save_to_database(self):
        """Saves user information to the database (simulated with a print statement)."""
        print(f"Saving {self.name} to the database...")

    def format_report(self):
        """Formats the user data as a report."""
        return f"User Report:\nName: {self.name}\nEmail: {self.email}"

    def send_email(self, message: str):
        """Simulates sending an email to the user."""
        print(f"Sending email to {self.email}:\n{message}")