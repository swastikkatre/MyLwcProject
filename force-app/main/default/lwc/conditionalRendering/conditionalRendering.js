import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {
    fname;
    phone;
    Age;
    isVisible=false;

    handlerChange(event){
 const name =event.target.name;
     if(name === 'fname'){

        this.name = event.target.value;

     }
      else if(name === 'phone'){

        this.phone = event.target.value;

     }
      else if(name === 'Age'){

        this.Age = event.target.value;

     }
    }
    SubmitClick(){
        this.isVisible=true;
    }
    CancleClick(){
        this.isVisible=false;
    }
   
    
}