const { DataTypes } = require("sequelize");
module.exports = (sequelize) => sequelize.define("Task", {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  status: { type: DataTypes.ENUM("todo", "in-progress", "done"), defaultValue: "todo" },
  userId: { type: DataTypes.UUID, allowNull: false }
});