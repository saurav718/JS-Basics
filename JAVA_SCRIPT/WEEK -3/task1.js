class linkedlist{
    constructor(data){
        this.data=data;
        this.nect=null;
    }
    printList() {
    let current = this.head;
    while (current) {
      console.log(current.value);
      current = current.next;
    }
  }
}

const Node1= new linkedlist(10);

const Node2= new linkedlist(20);

const Node3= new linkedlist(30);

const Node4= new linkedlist(40);

const Node5= new linkedlist(50);

console.log(Node1.data);

// console.log(Node1.next.data);

