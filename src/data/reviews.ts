export type ReviewTag = "Taste" | "Fitness" | "Sweetness" | "Texture" | "Value";

export type Review = {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
  tag: ReviewTag;
  helpful: number;
  time: string;
  verified: boolean;
  purchasedSize: string;
};

export const reviews: Review[] = [
  {
    id: "aman-1",
    name: "Aman Sharma",
    avatar: "AS",
    avatarColor: "bg-amber-500",
    location: "Delhi, India",
    rating: 5,
    title: "Best peanut butter I've ever had!",
    comment: "Absolutely amazing taste — feels premium and super creamy. I add it to my morning toast and oatmeal every single day now.",
    tag: "Taste",
    helpful: 24,
    time: "2 days ago",
    verified: true,
    purchasedSize: "500g",
  },
  {
    id: "riya-1",
    name: "Riya Kapoor",
    avatar: "RK",
    avatarColor: "bg-rose-400",
    location: "Mumbai, India",
    rating: 4,
    title: "Perfect gym nutrition",
    comment: "Great for gym diet. Good macros and doesn't feel heavy. Mixes really well in protein shakes too.",
    tag: "Fitness",
    helpful: 18,
    time: "1 week ago",
    verified: true,
    purchasedSize: "1Kg",
  },
  {
    id: "kunal-1",
    name: "Kunal Mehta",
    avatar: "KM",
    avatarColor: "bg-indigo-500",
    location: "Bangalore, India",
    rating: 5,
    title: "Beats Nutella hands down",
    comment: "Better than Nutella honestly. I'm hooked. The chocolate and peanut ratio is just right.",
    tag: "Value",
    helpful: 12,
    time: "1 week ago",
    verified: true,
    purchasedSize: "300g",
  },
  {
    id: "neha-1",
    name: "Neha Gupta",
    avatar: "NG",
    avatarColor: "bg-pink-400",
    location: "Pune, India",
    rating: 2,
    title: "Too sweet for my taste",
    comment: "Too sweet for me, but texture is nice. Might be perfect for someone with a sweet tooth though.",
    tag: "Sweetness",
    helpful: 7,
    time: "2 weeks ago",
    verified: true,
    purchasedSize: "300g",
  },
  {
    id: "arjun-1",
    name: "Arjun Singh",
    avatar: "AJ",
    avatarColor: "bg-teal-500",
    location: "Hyderabad, India",
    rating: 3,
    title: "Good but could be richer",
    comment: "Decent. I wish it had a slightly richer cocoa finish. Would come back if they improve the flavour depth.",
    tag: "Taste",
    helpful: 5,
    time: "3 weeks ago",
    verified: false,
    purchasedSize: "500g",
  },
  {
    id: "shruti-1",
    name: "Shruti Patel",
    avatar: "SP",
    avatarColor: "bg-violet-500",
    location: "Ahmedabad, India",
    rating: 4,
    title: "Spreads like a dream",
    comment: "Smooth texture and spreads well. Kids loved it on bread. Will definitely reorder the 1Kg pack.",
    tag: "Texture",
    helpful: 9,
    time: "1 month ago",
    verified: true,
    purchasedSize: "500g",
  },
];
