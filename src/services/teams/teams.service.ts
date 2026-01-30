import { AppDataSource } from "../../database/connection";
import { RadioPerCity, Station, Team, TeamMember, User } from "../../database/entities";



export class TeamServices{
        
   private radio=AppDataSource.getRepository(RadioPerCity);
   private user=AppDataSource.getRepository(User);
   private stationRepo=AppDataSource.getRepository(Station);
   private team=AppDataSource.getRepository(Team);
   private teamMemberRepo=AppDataSource.getRepository(TeamMember);

    async cities(){
                
        const data = await this.radio.find({select:{city:true}});
         return data;
    } 

     async members(){
                
        const data = await this.user.find({where:{role:"QA"}});
         return data;
    } 

    async station() {
        const stations = await this.stationRepo.find({
            select: { id: true, station: true },
        });

    return stations;
    }

     async teams() {
        const teams = await this.team.find();
        return teams;
    }

    async newTeam( name:string, city:string, station:string, leadName:string, members:string[] ){
                
        // 1) Create team
        const team = this.team.create({
            team_name: name,
            city,
            station,
            team_lead: leadName,
        });

        // 2) Save team first (so it gets ID)
        const savedTeam = await this.team.save(team);

        // 3) Create TeamMember records
        const teamMembers = members.map((id) =>
            this.teamMemberRepo.create({
            team: savedTeam,
            user: { id: id } as any, // attach user by id
            })
        );

        await this.teamMemberRepo.save(teamMembers);

        // 4) Return full team with members
        const fullTeam = await this.team.findOne({
            where: { id: savedTeam.id },
            relations: { members: { user: true } },
        });

        return fullTeam;
    } 

}