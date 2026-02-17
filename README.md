UI Flow

Auentication ->if(waiter or cashier or kitchen)
if(waiter){
  choose table->if(ordered)->show ordered menu else show all menu by category
  after complete order->click order button->send->kitchen and cashier 
  add more order button to customer order more
}

if(cashier){
  bill payment
  
}