export interface IPostCard {
  _id: string
  body: string
  privacy: string
  user: User
  image:string
  sharedPost: sharedPost
  likes: string[]
  createdAt: string
  commentsCount: number
  topComment: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked: boolean
}
export interface sharedPost{
    _id:string
    body:string
    image:string
    privacy:string
    user:User2
    sharedPost:sharedPost
    likes:string[]
    createdAt:string
    commentsCount: number
    sharesCount: number
    likesCount: number

}

export interface User {
  _id: string
  name: string
  username: string
  photo: string
}
export interface User2 {
  _id: string
  name: string
  username: string
  photo: string
}

export interface TopComment {
  _id: string
  content: string
  commentCreator: CommentCreator
  post: string
  parentComment: any
  likes: string[]
  createdAt: string
  image:string
}

export interface CommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}
