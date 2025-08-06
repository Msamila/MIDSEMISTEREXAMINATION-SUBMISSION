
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

const postClass = new Info(
  
    123456789,{
    Id: "customer-1001",
    name: "John Doe",
    email:"joedoe@gmail.com"
  },{
    street: "45 indipendence",
    city: "Lilongwe",
    country: "Malawi",
    PostCode: "265",
  },[
    { productID: "P-001", name:"wireless", quantity: 2, price:7500 },
    { productID: "P-002", name:"MechanicalBoard", quantity: 1, price:725500 },
  ],{
    method:"mobile",
    phone:"0998115263",
    transactionID: "TXN-900027654",
    success:true,
  },{
    method:"courier",
    status: "instransit",
    estimateddelivery:" 2025-08-10"
  },
  ["NewUser10","FREESHIP"],40500,"2025-08-04T08:30:00Z","2025-08-04T09:00:00Z",
);

// Update Object (using Literal Object)
StyleLiteralLiteral.comments.push({
  commentId: "c769",
  userId: "xyz123",
  text: "Awesome post!",
  timestamp: "2025-08-04T10:00:00Z"
});
StyleLiteral.payments.transactionID='TXN-878465';
StyleLiteral.oderTotal.push('50070');


const jsonString = JSON.stringify(StyleLiteral);
const parsedObject = JSON.parse(jsonString);

