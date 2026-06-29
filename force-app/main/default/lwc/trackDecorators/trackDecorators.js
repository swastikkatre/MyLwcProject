import { LightningElement,track } from 'lwc';

export default class TrackDecorator extends LightningElement {

  @track person = {
               name : 'Mayur',
               phone : '98748785695',
               age : 20
   }
   
   handlerChange(event){
         
       const name = event.target.name; //phone
       if(name === 'Fname') //false
       {
            this.person.name = event.target.value;
       }
       else if(name === 'Phone')
       {
            this.person.phone = event.target.value;
       }
       else if(name === 'Age')
       {
            this.person.age = event.target.value;
       }
   }

   

    
}