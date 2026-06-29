import { LightningElement } from 'lwc';

export default class EPrescription extends LightningElement {

    //properties
    //=============
    patientName='';
    medication='';
    dosage='';

    prescriptions=[];

    /* Ye property hai isliye upar sab properties ke sath hi rahegi.*/
    
//===Dropdown Option =====

    medicationOptions=[
        {label:'Paracetamol',value:'Paracetamol'},
        {label:'crosin', value:'crosin'},
        {label:'Dolo 650',value:'Dolo 650'}
    ];

    dosageOptions=[
        {label: '1 Tablet', value:'1 Tablet'},
        {label: '2 Tablets', value:'2 Tablets'},
        {label:'3 Tablets',value:'3 Tablets'}
    ];

    //=== Event Handler ===
    handlePatientName(event){

        this.patientName=event.target.value;
        console.log('Patient Name:' + this.patientName);
    }

    handleMedication(event){
        this.medication = event.target.value;
    }

    handleDosage(event) {
        this.dosage= event.target.value;
    }

    // ==== save prescription ====
    /*savePrescription(){
       
        const prescription ={
            patientName : this.patientName,
            medication : this.medication,
            dosage : this.dosage
        };

        this.prescriptions.push(prescription);
        console.log(this.prescriptions);
}*/
savePrescription() {

    alert('Button Clicked');

    const prescription = {
        patientName: this.patientName,
        medication: this.medication,
        dosage: this.dosage
    };

    this.prescriptions.push(prescription);

    console.log(JSON.stringify(this.prescriptions));

}
}