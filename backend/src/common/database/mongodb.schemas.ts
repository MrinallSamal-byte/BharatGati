import { Schema, Document } from 'mongoose';

/**
 * MongoDB Schemas for Geo-Spatial and Time-Series Data
 * These complement the PostgreSQL database for location tracking
 */

// ============================================
// LIVE LOCATION TRACKING
// ============================================

export interface ILiveLocation extends Document {
  userId: string;
  tripId: string;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  heading: number;
  speed: number;
  accuracy: number;
  timestamp: Date;
}

export const LiveLocationSchema = new Schema<ILiveLocation>({
  userId: { type: String, required: true, index: true },
  tripId: { type: String, required: true, index: true },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  heading: { type: Number },
  speed: { type: Number },
  accuracy: { type: Number },
  timestamp: { type: Date, default: Date.now, index: true }
}, {
  timeseries: {
    timeField: 'timestamp',
    metaField: 'userId',
    granularity: 'seconds'
  }
});

// Geospatial index for location queries
LiveLocationSchema.index({ location: '2dsphere' });

// ============================================
// TRAFFIC HEATMAP DATA
// ============================================

export interface ITrafficHeatmap extends Document {
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  congestionLevel: number; // 0-1
  averageSpeed: number;
  vehicleCount: number;
  timestamp: Date;
  roadSegmentId?: string;
}

export const TrafficHeatmapSchema = new Schema<ITrafficHeatmap>({
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  congestionLevel: { type: Number, required: true },
  averageSpeed: { type: Number, required: true },
  vehicleCount: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now, index: true },
  roadSegmentId: { type: String, index: true }
}, {
  timeseries: {
    timeField: 'timestamp',
    granularity: 'minutes'
  }
});

TrafficHeatmapSchema.index({ location: '2dsphere' });

// ============================================
// ROAD QUALITY HEATMAP
// ============================================

export interface IRoadQuality extends Document {
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  qualityScore: number; // 1-5
  vibrationLevel: number;
  reportedBy: string;
  timestamp: Date;
  verified: boolean;
}

export const RoadQualitySchema = new Schema<IRoadQuality>({
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  qualityScore: { type: Number, required: true, min: 1, max: 5 },
  vibrationLevel: { type: Number },
  reportedBy: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now, index: true },
  verified: { type: Boolean, default: false }
});

RoadQualitySchema.index({ location: '2dsphere' });

// ============================================
// GHOST VEHICLES (SIMULATION)
// ============================================

export interface IGhostVehicle extends Document {
  vehicleId: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  speed: number;
  heading: number;
  vehicleType: string;
  routePath: Array<[number, number]>;
  currentRouteIndex: number;
  lastUpdate: Date;
  isActive: boolean;
}

export const GhostVehicleSchema = new Schema<IGhostVehicle>({
  vehicleId: { type: String, required: true, unique: true, index: true },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  speed: { type: Number, default: 0 },
  heading: { type: Number, default: 0 },
  vehicleType: { type: String, default: 'car' },
  routePath: { type: [[Number]], default: [] },
  currentRouteIndex: { type: Number, default: 0 },
  lastUpdate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

GhostVehicleSchema.index({ location: '2dsphere' });

// ============================================
// EVENT LOG (Time-Series Events)
// ============================================

export interface IEventLog extends Document {
  eventType: string; // 'CONGESTION', 'ACCIDENT', 'BATTERY_LOW', 'SPEED_LIMIT'
  severity: string; // 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  description: string;
  metadata: Record<string, any>;
  timestamp: Date;
  isActive: boolean;
  resolvedAt?: Date;
}

export const EventLogSchema = new Schema<IEventLog>({
  eventType: { type: String, required: true, index: true },
  severity: { type: String, required: true },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  description: { type: String, required: true },
  metadata: { type: Schema.Types.Mixed, default: {} },
  timestamp: { type: Date, default: Date.now, index: true },
  isActive: { type: Boolean, default: true },
  resolvedAt: { type: Date }
}, {
  timeseries: {
    timeField: 'timestamp',
    granularity: 'seconds'
  }
});

EventLogSchema.index({ location: '2dsphere' });
EventLogSchema.index({ eventType: 1, timestamp: -1 });
