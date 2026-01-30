import { AppDataSource } from "../../database/connection"
import { User } from "../../database/entities";
import { RadioPerCity } from "../../database/entities/radiopercity"
import { Station } from "../../database/entities/station";

export class UserService{


    private radioRepo=AppDataSource.getRepository(RadioPerCity);
    private stationRepo=AppDataSource.getRepository(Station);
    private userRepo=AppDataSource.getRepository(User)


    //get all cities
    async city(){
              
        const data=await this.radioRepo.find();
        return {
            cities:data
        }
    }


    //get all stations
    async station(){
              
       const result = await this.stationRepo
            .createQueryBuilder("station")
            .select("DISTINCT station.station", "station")
            .getRawMany();
        return {
            stations:result};
    }

    //add station and city
    async addData(city:string,station:string,res:any){
              
       // 1️⃣ Check if city exists
        let cityEntity = await this.radioRepo.findOne({
            where: { city }
        });

        // 2️⃣ Create city if not exists
        if (!cityEntity) {
            cityEntity = this.radioRepo.create({ city });
            await this.radioRepo.save(cityEntity);
        }

        // 3️⃣ Create station
        const stationEntity = this.stationRepo.create({
            station,
            city: cityEntity
        });

        await this.stationRepo.save(stationEntity);

        return {
            msg:"City and station added successfully"
        }

    }

    //get all users
    async users(){
              
       const result = await this.userRepo.find();
            
        return result;
    }

    async updateUser(email: string, role: string,res:any) {
        const user = await this.userRepo.findOne({
            where: { email },
        });

        if (!user) {
            throw new Error("User not found");
        }

        await this.userRepo.update(
            { email },      // condition
            { role }        // fields to update
        );

        return {
            email,
            role,
            message: "User role updated successfully",
        };
        }


     async deleteUser(email: string,res:any) {
        const user = await this.userRepo.findOne({
            where: { email },
        });

        if (!user) {
            throw new Error("User not found");
        }

        const result = await this.userRepo.delete({ email });
        return result;
        }


                
}

export default new UserService();