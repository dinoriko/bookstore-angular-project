export type Genre='Programming'|'Design'|'Business'|'Fiction'|'Self-development';
export interface LocalizedText{en:string;uk:string}
export interface BookItem{id:number;title:LocalizedText;author:string;genre:Genre;price:number;rating:number;pages:number;stock:number;image:string;description:LocalizedText;featured:boolean}
export interface CartItem{bookId:number;quantity:number}
