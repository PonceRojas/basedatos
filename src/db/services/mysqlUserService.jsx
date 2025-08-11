import AbstractUserService from "./userServiceInterface";

export default class MySQLUserService extends AbstractUserService {
  async fetchAll() {
    const res = await fetch("http://localhost:3001/users");
    return await res.json();
  }

  async create(user) {
    const res = await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    return await res.json();
  }

  async delete(userId) {
    await fetch(`http://localhost:3001/users/${userId}`, { method: "DELETE" });
    return { success: true };
  }
}
//Modificar este apartado para saber en que apartado de base de datos esta trabajando