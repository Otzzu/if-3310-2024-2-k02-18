import { GetUserConnBodyRes } from "@/api";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import placeholder from "@/assets/user.png";
import { NavLink } from "react-router";
import { useAuth } from "@/hooks/useAuth";

export function ConnCard({
  id,
  email,
  fullName,
  profilePhotoPath,
  username,
  paramId,
  setClose,
  closeModal = false,
}: GetUserConnBodyRes["body"]["user_connection"][0] & {
  paramId: number;
  closeModal?: boolean;
  setClose?: () => void;
}) {
  const { user } = useAuth();

  return (
    <div className="border-b pb-2 last:border-b-0 w-full">
      <div className="flex items-center sm:flex-row flex-col sm:justify-between gap-3 mt-2 mb-2">
        <div className="flex items-center gap-3 w-full">
          <Avatar className="w-14 h-14">
            <AvatarImage
              src={profilePhotoPath || placeholder}
              alt="profile photo"
            />
            <AvatarFallback>
              {username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <NavLink
              to={`/profile/${id}`}
              className="font-semibold text-md cursor-pointer hover:text-linkedinBlue hover:underline"
            >
              {fullName}
            </NavLink>
            <h3 className="text-gray-500 text-sm">{username}</h3>
            <h3 className="text-gray-500 text-sm">{email}</h3>
          </div>
        </div>
        <div className="w-full sm:w-fit sm:mt-0 mt-3">
          {user && user.id === paramId && (
            <NavLink
              onClick={closeModal ? setClose : undefined}
              to={`/messaging/${id}`}
              className="text-linkedinBlue text-sm sm:text-base border border-linkedinBlue py-2 px-4 rounded-full hover:bg-linkedinBlue hover:text-white transition font-medium"
            >
              Message
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
}
