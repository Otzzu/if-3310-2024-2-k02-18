import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/ui/footer";
import { Pencil, Trash, ArrowRight, PlusIcon } from "lucide-react";
import { Dialog } from "@headlessui/react";
import { useState } from "react";

interface FeedItemProps {
  id: number;
  time: string;
  content: string;
  name: string;
  onEditClick: (id: number, content: string) => void;
  onDeleteClick: (id: number) => void;
}

function FeedItem({
  id,
  time,
  content,
  name,
  onEditClick,
  onDeleteClick,
}: FeedItemProps) {
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center gap-3 mb-2 justify-between">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="" alt={name} />
            <AvatarFallback>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{name}</h3>
            <p className="text-sm text-muted-foreground">{time}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEditClick(id, content)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => onDeleteClick(id)}>
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <p className="text-gray-800 mb-2">{content}</p>
    </div>
  );
}

const ConfirmDeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50">
      <div className="flex items-center justify-center h-full">
        <Dialog.Panel className="bg-white rounded-lg p-6 w-[400px] h-[200px] mx-auto flex flex-col justify-between shadow-lg">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Delete Post
          </Dialog.Title>
          <p className="text-gray-700">
            Are you sure you want to delete this post? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-600 py-1 px-4 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Cancel
            </Button>
            <Button
              onClick={onConfirm}
              className="text-red-600 border border-red-500 py-1 px-4 rounded-2xl hover:bg-red-600 hover:text-white transition font-medium bg-white"
            >
              Delete
            </Button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

const EditPostModal = ({
  isOpen,
  onClose,
  onSave,
  content,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedContent: string) => void;
  content: string;
}) => {
  const [editedContent, setEditedContent] = useState(content);

  const handleSave = () => {
    if (editedContent.trim()) {
      onSave(editedContent);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50">
      <div className="flex items-center justify-center h-full">
        <Dialog.Panel className="bg-white rounded-lg p-6 w-[800px] h-[600px] mx-auto flex flex-col shadow-lg">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Edit Post
          </Dialog.Title>
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="flex-grow p-3 border border-gray-300 rounded-md resize-none"
            rows={5}
          />
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-600 py-1 px-4 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="text-linkedinBlue border border-linkedinBlue py-1 px-4 rounded-2xl hover:bg-linkedinBlue hover:text-white transition font-medium bg-white"
            >
              Save
            </Button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

const AddPostModal = ({
  isOpen,
  onClose,
  onAdd,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (content: string) => void;
}) => {
  const [content, setContent] = useState("");

  const handleAddPost = () => {
    if (content.trim()) {
      onAdd(content);
      setContent("");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50">
      <div className="flex items-center justify-center h-full">
        <Dialog.Panel className="bg-white rounded-lg p-6 w-[800px] h-[600px] mx-auto flex flex-col shadow-lg">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Add New Post
          </Dialog.Title>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-grow p-3 border border-gray-300 rounded-md resize-none"
            placeholder="Write your post here..."
            rows={5}
          />
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-600 py-1 px-4 rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddPost}
              className="text-linkedinBlue border border-linkedinBlue py-1 px-4 rounded-2xl hover:bg-linkedinBlue hover:text-white transition font-medium bg-white"
            >
              Add Post
            </Button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default function Profile() {
  const [profileData, setProfileData] = useState({
    id: "0",
    username: "PPPPP",
    fullName: "PPPPP",
    work_history: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "UI/UX Design"],
    profile_photo: "",
    connection_count: 0,
    relevant_posts: [
      {
        id: 1,
        time: "1 day ago",
        content: "pppppppppppppppppppppppppppppppppppp",
        name: "PPPPP",
      },
      {
        id: 2,
        time: "3 days ago",
        content: "ppppppppppppppppppppppppppppppppppppppppppppp",
        name: "PPPPP",
      },
    ],
  });

  const [modalEditOpen, setModalEditOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");
  const [addPostModalContent, setAddPostModalContent] = useState("");
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<number | null>(null);
  const [addPostModalOpen, setAddPostModalOpen] = useState(false);

  const handleEditClick = (id: number, content: string) => {
    setEditingPostId(id);
    setModalContent(content);
    setModalEditOpen(true);
  };

  const handleSavePost = (updatedContent: string) => {
    setModalEditOpen(false);
  };

  const handleDeleteClick = (id: number) => {
    setPostToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    //
  };

  const handleAddPost = (content: string) => {
    //
  };

  const onAddPostClick = () => {
    setAddPostModalOpen(true);
  };

  return (
    <div className="w-[800px] mx-auto space-y-4 mb-5">
      <Card>
        <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50 relative">
          <Avatar className="absolute -bottom-12 left-8 w-24 h-24 border-4 border-white">
            <AvatarImage
              src={profileData.profile_photo}
              alt="Profile picture"
            />
            <AvatarFallback>
              {profileData.fullName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-4 right-4"
          >
            <Pencil className="h-4 w-4 rounded-full" />
          </Button>
        </div>

        <CardHeader className="pt-16 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">{profileData.fullName}</h2>
            <p className="text-muted-foreground">{profileData.username}</p>
          </div>
        </CardHeader>

        <CardContent>
          <div>
            <span className="font-medium text-linkedinBlue">
              {profileData.connection_count}
            </span>
            <span className="text-linkedinBlue"> Connections</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex">
            <h3 className="text-xl font-semibold flex-1">Recent Posts</h3>
            <Button
              className="flex-2"
              size="icon"
              variant="ghost"
              onClick={() => onAddPostClick()}
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-4">
            {profileData.relevant_posts.map((post) => (
              <FeedItem
                key={post.id}
                {...post}
                onEditClick={handleEditClick}
                onDeleteClick={handleDeleteClick}
              />
            ))}
          </div>
          <div className="border-t -mx-6">
            <button className="w-full py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Show all 15 posts{" "}
              <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex">
            <h3 className="text-xl font-semibold flex-1">Work History</h3>
            <Button
              className="flex-2"
              size="icon"
              variant="ghost"
              onClick={() => onAddPostClick()}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-800">{profileData.work_history}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex">
            <h3 className="text-xl font-semibold flex-1">Recent Posts</h3>
            <Button
              className="flex-2"
              size="icon"
              variant="ghost"
              onClick={() => onAddPostClick()}
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {profileData.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Footer />
      <EditPostModal
        isOpen={modalEditOpen}
        onClose={() => setModalEditOpen(false)}
        onSave={handleSavePost}
        content={modalContent}
      />
      {/* <AddPostModal
        isOpen={addPostModalOpen}
        onClose={() => setAddPostModalOpen(false)}
        onAdd={handleAddPost}
        content={addPostModalContent}
      /> */}
      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
