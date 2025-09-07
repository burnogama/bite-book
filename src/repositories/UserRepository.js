import prisma from "../../prisma/client.js";
import BaseRepository from "./baseRepository.js";

class UserRepository extends BaseRepository {
    constructor(prisma) {
        super(prisma, "user");
    }

    async findProfileByEmail(email) {
        return await this.prisma[this.model].findUnique({
            where: { email },
            select: {
                name: true,
                email: true,
                role: true,
                isPublic: true,
                createdAt: true,
            },
        });
    }
}

export default new UserRepository(prisma);
