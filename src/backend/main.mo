import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
    phone : ?Text;
    address : ?Text;
  };

  public type Product = {
    id : Nat;
    name : Text;
    price : Nat;
    description : Text;
    imageUrl : Text;
    discountPrice : ?Nat;
    category : Text;
  };

  public type OrderItem = {
    productId : Nat;
    quantity : Nat;
    price : Nat;
  };

  public type DeliveryOption = {
    #standard;
  };

  public type PaymentOption = {
    #cashOnDelivery;
    #upi;
    #card;
  };

  public type Order = {
    id : Nat;
    customerName : Text;
    customerPhone : Text;
    customerAddress : Text;
    customerPincode : Text;
    items : [OrderItem];
    total : Nat;
    deliveryOption : DeliveryOption;
    paymentOption : PaymentOption;
    timestamp : Int;
  };

  public type ContactUsForm = {
    name : Text;
    phone : Text;
    message : Text;
    submissionTimestamp : Int;
  };

  let productCatalog = Map.empty<Nat, Product>();
  let orders = Map.empty<Nat, Order>();
  let contactUsSubmissions = Map.empty<Nat, ContactUsForm>();

  var nextOrderId = 1;
  var nextContactId = 1;

  // Public: Anyone can place an order (including guests)
  public shared ({ caller }) func addOrder(
    customerName : Text,
    customerPhone : Text,
    customerAddress : Text,
    customerPincode : Text,
    items : [OrderItem],
    total : Nat,
    deliveryOption : DeliveryOption,
    paymentOption : PaymentOption
  ) : async Nat {
    let order : Order = {
      id = nextOrderId;
      customerName;
      customerPhone;
      customerAddress;
      customerPincode;
      items;
      total;
      deliveryOption;
      paymentOption;
      timestamp = Time.now();
    };

    orders.add(nextOrderId, order);
    nextOrderId += 1;
    order.id;
  };

  // Public: Anyone can submit contact form (including guests)
  public shared ({ caller }) func addContactUsForm(name : Text, phone : Text, message : Text) : async Nat {
    let form : ContactUsForm = {
      name;
      phone;
      message;
      submissionTimestamp = Time.now();
    };
    contactUsSubmissions.add(nextContactId, form);
    nextContactId += 1;
    nextContactId - 1;
  };

  // Public: Anyone can view products (including guests)
  public query ({ caller }) func getProducts() : async [Product] {
    productCatalog.values().toArray();
  };

  // Admin only: Populate test data
  public shared ({ caller }) func populateTestData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can populate test data");
    };

    let products : [Product] = [
      {
        id = 1;
        name = "Flower Pot Mini";
        price = 100;
        description = "Mini flower pots";
        imageUrl = "url_to_image_1";
        discountPrice = ?90;
        category = "flowerPots";
      },
      {
        id = 2;
        name = "Sparkler Assortment";
        price = 85;
        description = "Various sparklers";
        imageUrl = "url_to_image_2";
        discountPrice = null;
        category = "sparklers";
      },
      {
        id = 3;
        name = "Ground Chakkar Pack";
        price = 150;
        description = "Set of ground chakkars";
        imageUrl = "url_to_image_3";
        discountPrice = ?130;
        category = "chakkars";
      },
      {
        id = 4;
        name = "Rocket Multicolor";
        price = 250;
        description = "Multicolored rockets";
        imageUrl = "url_to_image_4";
        discountPrice = null;
        category = "rockets";
      },
      {
        id = 5;
        name = "Thunder Bomb";
        price = 200;
        description = "Loud thunder bombs";
        imageUrl = "url_to_image_5";
        discountPrice = ?180;
        category = "bombs";
      },
      {
        id = 6;
        name = "Fancy Crackers Pack";
        price = 300;
        description = "Assortment of fancy crackers";
        imageUrl = "url_to_image_6";
        discountPrice = null;
        category = "fancyCrackers";
      },
      {
        id = 7;
        name = "Kids Crackers";
        price = 120;
        description = "Safe crackers for kids";
        imageUrl = "url_to_image_7";
        discountPrice = ?100;
        category = "kidsCrackers";
      },
      {
        id = 8;
        name = "Gift Box";
        price = 500;
        description = "Perfect for gifting";
        imageUrl = "url_to_image_8";
        discountPrice = ?450;
        category = "giftBoxes";
      },
      {
        id = 9;
        name = "New Arrival CRACKER";
        price = 350;
        description = "Latest fireworks from Sivakasi. Exclusive limited-time offer.";
        imageUrl = "url_to_image_9";
        discountPrice = ?320;
        category = "newArrivals";
      },
    ];

    for (product in products.values()) {
      productCatalog.add(product.id, product);
    };
  };

  // Admin only: Add a product
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    productCatalog.add(product.id, product);
  };

  // Admin only: UpdSEate a product
  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    productCatalog.add(product.id, product);
  };

  // Admin only: Delete a product
  public shared ({ caller }) func deleteProduct(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    productCatalog.remove(productId);
  };

  // Admin only: View all orders
  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  // Admin only: View a specific order
  public query ({ caller }) func getOrder(orderId : Nat) : async ?Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    orders.get(orderId);
  };

  // Admin only: View all contact form submissions
  public query ({ caller }) func getAllContactSubmissions() : async [ContactUsForm] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact submissions");
    };
    contactUsSubmissions.values().toArray();
  };

  // Admin only: View a specific contact submission
  public query ({ caller }) func getContactSubmission(submissionId : Nat) : async ?ContactUsForm {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact submissions");
    };
    contactUsSubmissions.get(submissionId);
  };
};
