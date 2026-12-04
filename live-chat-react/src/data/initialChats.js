const today = new Date();
const ago = (minutes) => new Date(today.getTime() - minutes * 60000).toISOString();

export const initialChats = [
  {
    id: "priya", name: "Priya Sharma", avatar: "https://i.pravatar.cc/120?img=47",
    online: true, unread: 2,
    messages: [
      { id: "p1", text: "Hi Abhishek! 👋", time: ago(24), from: "them" },
      { id: "p2", text: "Hey Priya! How are you?", time: ago(23), from: "me" },
      { id: "p3", text: "I'm good, thanks! 😊", time: ago(22), from: "them" },
      { id: "p4", text: "Great! Are you free for a quick call?", time: ago(21), from: "me" },
      { id: "p5", text: "Yes, sure. Let's do it now.", time: ago(20), from: "them" },
      { id: "p6", text: "Perfect! I'll join in 2 mins.", time: ago(19), from: "me" },
      { id: "p7", text: "See you soon!", time: ago(18), from: "them" }
    ]
  },
  {
    id: "rahul", name: "Rahul Verma", avatar: "https://i.pravatar.cc/120?img=12",
    online: true, unread: 1,
    messages: [{ id: "r1", text: "Okay, perfect 👍", time: ago(80), from: "them" }]
  },
  {
    id: "sneha", name: "Sneha Patel", avatar: "https://i.pravatar.cc/120?img=44",
    online: false, unread: 0,
    messages: [{ id: "s1", text: "Thanks!", time: ago(1440), from: "them" }]
  },
  {
    id: "amit", name: "Amit Singh", avatar: "https://i.pravatar.cc/120?img=13",
    online: true, unread: 0,
    messages: [{ id: "a1", text: "Let's catch up tomorrow?", time: ago(1500), from: "them" }]
  },
  {
    id: "neha", name: "Neha Gupta", avatar: "https://i.pravatar.cc/120?img=45",
    online: false, unread: 0,
    messages: [{ id: "n1", text: "Sounds good!", time: ago(2880), from: "them" }]
  },
  {
    id: "rohan", name: "Rohan Mehta", avatar: "https://i.pravatar.cc/120?img=11",
    online: true, unread: 0,
    messages: [{ id: "ro1", text: "Great work!", time: ago(4320), from: "them" }]
  }
];