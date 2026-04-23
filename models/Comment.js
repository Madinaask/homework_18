import { DataTypes } from 'sequelize'

export default function defineComment(sequelize) {
  const Comment = sequelize.define('Comment', {
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  })

  return Comment
}
