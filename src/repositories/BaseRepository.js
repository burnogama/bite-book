export default class BaseRepository {
    constructor(prisma, model) {
        this.prisma = prisma;
        this.model = model;
    }

    //Create
    async create(data) {
        return await this.prisma[this.model].create({ data });
    }

    //Find All
    async findAll() {
        return await this.prisma[this.model].findMany();
    }

    //Find By ID
    async findById(id) {
        return await this.prisma[this.model].findUnique({ where: { id } });
    }

    //Find By Email
    async findByEmail(email) {
        return await this.prisma[this.model].findUnique({ where: { email } });
    }

    //Update
    async update(id, data) {
        return await this.prisma[this.model].update({ where: { id }, data });
    }

    //Delete
    async delete(id) {
        return await this.prisma[this.model].delete({ where: { id } });
    }
}
