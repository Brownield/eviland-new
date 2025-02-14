import { Exclude, Expose, instanceToPlain } from 'class-transformer';
import { User } from 'src/admin/users/entities/user.entity';
import { SkinDto } from 'src/game/cabinet/skin/dto/skin.dto';
import { CloakDto } from 'src/game/cabinet/skin/dto/cloak.dto';
import { Role } from 'src/admin/roles/entities/role.entity';
import { transformPermissions } from 'src/admin/roles/guards/permisson.guard';

export class GravitPermissions {
  perms: string[];
  roles: string[];
}

class AssetsDto {
  SKIN: SkinDto;
  CAPE: CloakDto;
}

@Exclude()
export class GravitUserDto {
  perms: string[];
  roles: Role[];

  @Expose()
  username: string;

  @Expose()
  uuid: string;

  @Expose()
  accessToken: string;

  @Expose()
  assets: AssetsDto;

  constructor(partial: Partial<User>) {
    Object.assign(this, transformPermissions(partial));

    this.assets = {
      SKIN: partial.skin ? (instanceToPlain(new SkinDto(partial.skin)) as SkinDto) : undefined,
      CAPE: partial.cloak ? (instanceToPlain(new CloakDto(partial.cloak)) as CloakDto) : undefined,
    };
  }

  @Expose()
  get permissions(): GravitPermissions {
    return {
      perms: this.perms,
      roles: this.roles.map((role) => role.id),
    };
  }
}