import { FileTransferEvents } from "@peerdrop/shared-events";

export interface FileStartMessage {
  type: typeof FileTransferEvents.FILE_START;
  transferId: string;
  fileName: string;
  mimeType: string;
  size: number;
  totalChunks: number;
}

export interface FileChunkMessage {
  type: typeof FileTransferEvents.FILE_CHUNK;
  transferId: string;
  chunkIndex: number;
}

export interface FileEndMessage {
  type: typeof FileTransferEvents.FILE_END;
  transferId: string;
}

export interface FileCompleteMessage {
  type: typeof FileTransferEvents.FILE_COMPLETE;
  transferId: string;
}

export type FileTransferMessage =
  FileStartMessage | FileChunkMessage | FileEndMessage | FileCompleteMessage;
