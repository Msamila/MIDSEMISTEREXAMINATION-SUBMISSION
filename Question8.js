function DiscountCalculate(price, customerType, isholiday){
    if(price<5000){
        return price;
    }else{
        if(customerType='regular'){
            price=price-(price*0.05)
        }else if(customerType='Member'){
            price=price-(price*0.1)
        }else if(customerType='VIP'){
            price=price-(price*0.2)
        }else{
            price
        }
    }
    return price;
}