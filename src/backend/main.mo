import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";

actor {
  type ContactRequest = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    contactType : Text;
    timestamp : Int;
    status : Text;
    responseStatus : Text;
  };

  type CreateContactData = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    contactType : Text;
  };

  var nextId = 0;

  // Persistent contacts list
  let persistentContactsList = List.empty<ContactRequest>();

  // Store contact message and issue timestamp
  public shared ({ caller }) func createContact(data : CreateContactData) : async Nat {
    let contactId = nextId;
    let newContact : ContactRequest = {
      id = contactId;
      name = data.name;
      email = data.email;
      subject = data.subject;
      message = data.message;
      contactType = data.contactType;
      timestamp = Time.now();
      status = "open";
      responseStatus = "not answered";
    };
    persistentContactsList.add(newContact);
    nextId += 1;
    contactId;
  };

  public query ({ caller }) func getAllContactRequests() : async [ContactRequest] {
    persistentContactsList.toArray();
  };

  public query ({ caller }) func getRequestById(id : Nat) : async ?ContactRequest {
    persistentContactsList.find(
      func(contact) {
        contact.id == id;
      }
    );
  };
};
