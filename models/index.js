import sequelize from '../config/db.js'
import defineUser from './User.js'
import definePost from './Post.js'
import defineComment from './Comment.js'

const User = defineUser(sequelize)
const Post = definePost(sequelize)
const Comment = defineComment(sequelize)

User.hasMany(Post, { foreignKey: 'userId', onDelete: 'CASCADE' })
Post.belongsTo(User, { foreignKey: 'userId', as: 'author' })

User.hasMany(Comment, { foreignKey: 'userId', onDelete: 'CASCADE' })
Comment.belongsTo(User, { foreignKey: 'userId', as: 'author' })

Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' })
Comment.belongsTo(Post, { foreignKey: 'postId' })

export { sequelize, User, Post, Comment }
