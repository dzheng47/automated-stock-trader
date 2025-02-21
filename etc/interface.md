class User:
    def __init__(self, name: str, email: str):
        self.name = name
        self.email = email

class DB:
    def __init__(self, list):
        self.list = list 

    def add_user(self):

    def remove_user(self):

    def get_user(self):

class Email:
    def __init__(self):

    def send_email(self, user, message, recipient):

class Report:
    def __init__(self):
    
    def create_report(self, user, message):


What are the benefits of refactoring the original code using SRP?
    If there is a change to one function or class it doesn't affect other classes and functions saving time changing lots of code.

How does the new design improve maintainability?
    Less time changing all of the code instead you only have to change one portion of the implemenetation.

How would this help if we wanted to swap the database?
    You only have to change database class.


Part 2:

class User:
    pass

class Database:
    pass

class trade:
    pass

class Bank_interaction:
    pass