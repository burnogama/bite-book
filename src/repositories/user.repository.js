import prisma from "../../prisma/client.js";

const userRepository = {
    findAll: () => prisma.user.findMany(), //admin
    findById: (id) => prisma.user.findUnique({ where: { id } }), //admin
    findByEmail: (email) => prisma.user.findUnique({ where: { email } }), //dados do user logado
    update: (id, data) => prisma.user.update({ where: { id }, data }),
    delete: (id) => prisma.user.delete({ where: { id } }),
};

export default userRepository;
