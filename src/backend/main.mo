import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor {
  type ContactFormEntry = {
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    message : Text;
    timestamp : Int;
  };

  module ContactFormEntry {
    public func compare(a : ContactFormEntry, b : ContactFormEntry) : {
      #less;
      #equal;
      #greater;
    } {
      Int.compare(a.timestamp, b.timestamp);
    };
  };

  let contactFormEntries = Map.empty<Principal, ContactFormEntry>();

  public shared ({ caller }) func submitContactForm(
    name : Text,
    email : Text,
    phone : Text,
    company : Text,
    message : Text,
  ) : async () {
    let entry : ContactFormEntry = {
      name;
      email;
      phone;
      company;
      message;
      timestamp = Time.now();
    };
    if (contactFormEntries.containsKey(caller)) {
      return;
    };
    contactFormEntries.add(caller, entry);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactFormEntry] {
    contactFormEntries.values().toArray().sort();
  };
};
