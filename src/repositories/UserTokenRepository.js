import prisma from "../../prisma/client.js";
import BaseRepository from "./baseRepository.js";

class UserToken extends BaseRepository {
    constructor(prisma) {
        super(prisma, "userToken");
    }

    async findByUserToken(refreshToken) {
        return this.prisma[this.model].findUnique({
            where: { refreshToken },
        });
    }

    async deleteByToken(refreshToken) {
        return this.prisma[this.model].delete({
            where: { refreshToken },
        });
    }
}

export default new UserToken(prisma);
