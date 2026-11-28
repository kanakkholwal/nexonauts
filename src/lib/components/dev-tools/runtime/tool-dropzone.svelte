<script lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadError } from "$lib/components/ui/file-upload";

type Props = {
	/** Same syntax as the input attribute, e.g. `image/*` or `.pdf`. */
	accept: string;
	onFiles: (files: File[]) => void;
};

let { accept, onFiles }: Props = $props();
</script>

<!-- Results live in the tool; FileUpload only validates and hands over what was dropped. -->
<FileUpload files={[]} {accept} onFilesAdded={onFiles}>
	<FileUploadDropzone />
	<FileUploadError />
</FileUpload>
