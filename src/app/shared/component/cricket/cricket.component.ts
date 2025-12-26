import { Component, ElementRef, ViewChild} from '@angular/core';
import { cricketers } from '../../const/cricket';
import { Icriket } from '../../models/cricket';

@Component({
  selector: 'app-cricket',
  templateUrl: './cricket.component.html',
  styleUrls: ['./cricket.component.scss']
})
export class CricketComponent  {
cricketersArr:Array<Icriket>=cricketers


  constructor() { }

iseditmode:boolean=false

@ViewChild('playername')playername!:ElementRef;
@ViewChild('playerrole')playerrole!:ElementRef;
@ViewChild('playerimg')playerimg!:ElementRef;
@ViewChild('century')century!:ElementRef;

edited!:string

onadd(){

  let obj:Icriket={
     id: Date.now().toString(),
    name:this.playername.nativeElement.value,
    role: this.playerrole.nativeElement.value,
    img: this.playerimg.nativeElement.value,
    centuries:this.century.nativeElement.value
}
console.log(obj)
this.cricketersArr.unshift(obj)
 this.playername.nativeElement.value=""
 this.playerrole.nativeElement.value=""
this.playerimg.nativeElement.value=""
this.century.nativeElement.value=""
}

onremove(id:string){
  let getindex = this.cricketersArr.findIndex(a=>a.id===id)
  this.cricketersArr.splice(getindex,1)
}

onedit(player:Icriket){

  this.edited=player.id;
  this.playername.nativeElement.value=player.name;
  this.playerrole.nativeElement.value=player.role;
  this.century.nativeElement.value=player.centuries;
  this.playerimg.nativeElement.value=player.img;

this.iseditmode=true
}


onupdate(){
  let upobj:Icriket={

    id:this.edited,
    name:this.playername.nativeElement.value,
    role: this.playerrole.nativeElement.value,
    img: this.playerimg.nativeElement.value,
    centuries:this.century.nativeElement.value
}

    this.playername.nativeElement.value=""
    this.playerrole.nativeElement.value=""
     this.playerimg.nativeElement.value=""
    this.century.nativeElement.value=""

let getindex=this.cricketersArr.findIndex(a=>a.id===upobj.id)
this.cricketersArr[getindex]=upobj
this.iseditmode=false


  }
}

  




