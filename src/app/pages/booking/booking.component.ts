import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MasterService } from '../../service/master.service'; 

@Component({
  selector: 'app-book-tickets',
  standalone: true,
  imports: [],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {
  scheduleId: number=0;
  scheduleData: any;
  seatArray: number[]=[];
  BookedSeatArray: number[]=[];
  constructor(private activatedroute: ActivatedRoute, private mastersrv:MasterService){
    this.activatedroute.params.subscribe((res:any)=>{
      this.scheduleId=res.id;
      this.getScheduleDataById();
      this.getBookedSeats();
    })
  }
  getScheduleDataById(){
    this.mastersrv.getscheduleById(this.scheduleId).subscribe((res:any)=>{
      this.scheduleData=res;
      for (let index = 1; index < this.scheduleData.totalSeats; index++) {
        this.seatArray.push(index);
      }
    })
  }
   getBookedSeats(){
    this.mastersrv.getbookedSeats(this.scheduleId).subscribe((res:any)=>{
      this.scheduleData=res;
    })
  }

  checkIfSeatBooked(seatNo: number) {
    return this.bookedSeatsArray.indexOf(seatNo);
  }

  selectSeat(seatNo: number) {
    debugger;
    const obj = {
      "passengerId": 0,
      "bookingId": 0,
      "passengerName": "",
      "age": 0,
      "gender": "",
      "seatNo": 0
    }
    obj.seatNo = seatNo;
    this.userSelectedSeatArray.push(obj)
  }
  checkIsSeatSelected(seatNo: number) {
    return this.userSelectedSeatArray.findIndex(m=>m.seatNo == seatNo);
  }

  bookNow() {
    debugger;
    if(this.userSelectedSeatArray.length == 0) {
      alert('Please Select Seats n Add Passenger details')
    } else {
      const loggedUSerDat=   localStorage.getItem('redBusUser');
      if(loggedUSerDat) {
        const loggData =  JSON.parse(loggedUSerDat);
        const obj = {
          "bookingId": 0,
          "custId": loggData.userId,
          "bookingDate": new Date(),
          "scheduleId": this.scheduleId,
          "BusBookingPassengers":  this.userSelectedSeatArray
        }
        this.masterSrv.onBooking(obj).subscribe((Res:any)=>{
            alert("Booking Success")
        },error=> {
  
        })
  
      } else {
        alert("Please Login ")
      }
    }
   
   
  }
}

}
