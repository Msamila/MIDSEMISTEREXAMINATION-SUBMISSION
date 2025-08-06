
const StyleLiteral = {
    orderId: 123456789,
    customer: {
    Id: "customer-1001",
    name: "John Doe",
    email:"joedoe@gmail.com"
  },
  address: {
    street: "45 indipendence",
    city: "Lilongwe",
    country: "Malawi",
    PostCode: "265",
  },
  address: [
    { productID: "P-001", name:"wireless", quantity: 2, price:7500 },
    { productID: "P-002", name:"MechanicalBoard", quantity: 1, price:725500 },
  ],
  payments: {
    method:"mobile",
    phone:"0998115263",
    transactionID: "TXN-900027654",
    success:true,
  },
  delivery: {
    method:"courier",
    status: "instransit",
    estimateddelivery:" 2025-08-10"
  },
  discountCode:["NewUser10","FREESHIP"],
  oderTotal: 40500,
  createdAt: "2025-08-04T08:30:00Z",
  updatedAt: "2025-08-04T09:00:00Z",
};

// Class Object is the one bellow
class Post {
  constructor(oderId, customer, address, items, payments, delivery,discountCode, OderTotal,createdAt, updatedAt) {
    this.oderId = oderId;
    this.customer = customer;
    this.address = address;
    this.items = items;
    this.payments = payments;
    this.delivery = delivery;
    this.discountCode=discountCode;
    this.OderTotal=OderTotal;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

const postClass = new Post(
  123456789,
  { userId: "ugyy7gh7", name: "John Doe", profilePicture: "https://url.net/123/pic.jpg" },
  [
    { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
    { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
  ],
  { likes: 254, loves: 34, haha: 67, wow: 23, sad: 0, angry: 0, shares: 45 },
  [
    { commentId: "c767", userId: "uytutyt6", text: "Gojasi wa kwathu!", timestamp: "2025-08-04T09:15:00Z" },
    { commentId: "c768", userId: "yyytywe", text: "Looking great my dear!", timestamp: "2025-08-04T09:15:00Z" }
  ],
  "public",
  "2025-08-04T08:30:00Z",
  "2025-08-04T09:00:00Z",
  ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);

// Function Constructor
function PostConstructor(postId, author, content, engagements, comments, privacy, createdAt, updatedAt, tags) {
  this.postId = postId;
  this.author = author;
  this.content = content;
  this.engagements = engagements;
  this.comments = comments;
  this.privacy = privacy;
  this.createdAt = createdAt;
  this.updatedAt = updatedAt;
  this.tags = tags;
}

const postFunc = new PostConstructor(
  123456789,
  { userId: "ugyy7gh7", name: "John Doe", profilePicture: "https://url.net/123/pic.jpg" },
  [
    { mediaType: "image", mediaUrl: "https://url.net/123/pic3.jpg" },
    { mediaType: "video", mediaUrl: "https://url.net/123/pic4.jpg" }
  ],
  { likes: 254, loves: 34, haha: 67, wow: 23, sad: 0, angry: 0, shares: 45 },
  [
    { commentId: "c767", userId: "uytutyt6", text: "Gojasi wa kwathu!", timestamp: "2025-08-04T09:15:00Z" },
    { commentId: "c768", userId: "yyytywe", text: "Looking great my dear!", timestamp: "2025-08-04T09:15:00Z" }
  ],
  "public",
  "2025-08-04T08:30:00Z",
  "2025-08-04T09:00:00Z",
  ["Alice Wawukali", "James Wantali", "Peter Woyera"]
);

// Update Object (using Literal Object)
postLiteral.comments.push({
  commentId: "c769",
  userId: "xyz123",
  text: "Awesome post!",
  timestamp: "2025-08-04T10:00:00Z"
});
postLiteral.engagements.likes += 1;
postLiteral.tags.pop();


const jsonString = JSON.stringify(postLiteral);
const parsedObject = JSON.parse(jsonString);

