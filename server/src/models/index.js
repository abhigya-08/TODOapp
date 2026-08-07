import { TodoModel } from "./todoModel.js";
import { UserModel } from "./userModel.js";

UserModel.hasMany(TodoModel, { foreignKey: "userId" });
TodoModel.belongsTo(UserModel, { foreignKey: "userId" });

export { TodoModel, UserModel };
