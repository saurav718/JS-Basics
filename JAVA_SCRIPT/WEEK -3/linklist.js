class Node{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}
class linkedlist{   
    constructor(data){
        this.head=null;
        this.size=0;
    }  
    isempty() {return this.head===null}
    getsize() {return this.size}
    
    prepend(data){
        const node=new Node(data);
        node.next=this.head;
        this.head=node;
        this.size++;
    }

    append(data){
        const node=new Node(data);
        if(this.isempty()){
            this.head=node
        }else{
            let curr=this.head;
            while(curr.next) curr=curr.next;
            curr.next=node;
        }
        this.size++;
    }    
    print(){
        let curr=this.head,str=''
        while(curr){
            str+=`${curr.data} `
            curr=curr.next
        }
        console.log(str+'null');
        
    }
}

const list=new linkedlist();
list.append(10);
list.append(20);
list.prepend(5);
list.print();