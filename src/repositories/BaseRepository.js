export default class BaseRepository {
    constructor(prisma, model) {
        this.prisma = prisma;
        this.model = model;
    }

    //Create
    async create(data) {
        return await this.model.create({ data });
    }

    //Find All
    async findAll() {
        return await this.model.findMany();
    }

    //Find By ID
    async findById(id) {
        return await this.model.findUnique({ where: { id } });
    }

    //Update
    async update(id, data) {
        return await this.model.update({ where: { id }, data });
    }

    //Delete
    async delete(id) {
        return await this.model.delete({ where: { id } });
    }
}
