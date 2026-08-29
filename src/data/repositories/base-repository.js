/**
 * Q360 AI V2 — Base Repository
 * 
 * Abstract base repository providing common CRUD operations
 * with proper authentication and authorization.
 * 
 * @module Q360/BaseRepository
 * @batch 3
 */

const { AuthenticationError, AuthorizationError, NotFoundError } = require('../../core/domain/errors.js');

/**
 * @typedef {Object} SupabaseClient
 * @property {Function} from - Get table reference
 * @property {object} auth - Auth methods
 */

/**
 * Base repository class for data access
 * @template T
 */
class BaseRepository {
  /**
   * @param {string} tableName - Database table name
   * @param {SupabaseClient} supabase - Supabase client instance
   * @param {Function} getUserIdFn - Function to get authenticated user ID
   */
  constructor(tableName, supabase, getUserIdFn) {
    if (!tableName) {
      throw new Error('Table name is required');
    }
    if (!supabase) {
      throw new Error('Supabase client is required');
    }
    if (!getUserIdFn) {
      throw new Error('getUser function is required');
    }

    this.tableName = tableName;
    this.supabase = supabase;
    this.getUserId = getUserIdFn;
  }

  /**
   * Get the table reference with user filtering
   * @returns {object} Query builder
   */
  table() {
    return this.supabase.from(this.tableName);
  }

  /**
   * Ensure user is authenticated
   * @returns {Promise<string>} User ID
   * @throws {AuthenticationError}
   */
  async ensureAuth() {
    const userId = await this.getUserId();
    if (!userId) {
      throw new AuthenticationError('User must be authenticated');
    }
    return userId;
  }

  /**
   * Get all records for the authenticated user
   * @param {object} options - Query options
   * @param {number} [options.limit=100] - Max records to return
   * @param {number} [options.offset=0] - Offset for pagination
   * @param {string} [options.orderBy='created_at'] - Field to order by
   * @param {boolean} [options.ascending=false] - Ascending order
   * @returns {Promise<T[]>}
   */
  async getAll({ limit = 100, offset = 0, orderBy = 'created_at', ascending = false } = {}) {
    const userId = await this.ensureAuth();

    const query = this.table()
      .select('*')
      .eq('user_id', userId)
      .range(offset, offset + limit - 1);

    if (orderBy) {
      query.order(orderBy, { ascending });
    }

    const { data, error } = await query;

    if (error) {
      console.error(`[BaseRepository.getAll] Error fetching ${this.tableName}:`, error);
      throw error;
    }

    return data || [];
  }

  /**
   * Get a single record by ID
   * @param {string} id - Record ID
   * @returns {Promise<T|null>}
   * @throws {NotFoundError}
   */
  async get(id) {
    await this.ensureAuth();

    const { data, error } = await this.table()
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new NotFoundError('Record', id);
      }
      console.error(`[BaseRepository.get] Error:`, error);
      throw error;
    }

    return data;
  }

  /**
   * Create a new record
   * @param {object} item - Record data (without user_id)
   * @returns {Promise<T>}
   */
  async create(item) {
    const userId = await this.ensureAuth();

    // Automatically add user_id
    const record = {
      ...item,
      user_id: userId,
      created_at: new Date().toISOString()
    };

    const { data, error } = await this.table()
      .insert(record)
      .select()
      .single();

    if (error) {
      console.error(`[BaseRepository.create] Error:`, error);
      throw error;
    }

    return data;
  }

  /**
   * Update an existing record
   * @param {string} id - Record ID
   * @param {object} updates - Fields to update (user_id cannot be updated)
   * @returns {Promise<T>}
   * @throws {NotFoundError}
   */
  async update(id, updates) {
    await this.ensureAuth();

    // Remove user_id from updates if present
    const { user_id, ...safeUpdates } = updates;

    const { data, error } = await this.table()
      .update({
        ...safeUpdates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new NotFoundError('Record', id);
      }
      console.error(`[BaseRepository.update] Error:`, error);
      throw error;
    }

    return data;
  }

  /**
   * Delete a record
   * @param {string} id - Record ID
   * @returns {Promise<void>}
   * @throws {NotFoundError}
   */
  async delete(id) {
    await this.ensureAuth();

    const { error } = await this.table()
      .delete()
      .eq('id', id);

    if (error) {
      console.error(`[BaseRepository.delete] Error:`, error);
      throw error;
    }
  }

  /**
   * Count records for the authenticated user
   * @returns {Promise<number>}
   */
  async count() {
    const userId = await this.ensureAuth();

    const { count, error } = await this.table()
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (error) {
      console.error(`[BaseRepository.count] Error:`, error);
      throw error;
    }

    return count || 0;
  }

  /**
   * Search records by field
   * @param {string} field - Field to search
   * @param {string} value - Search value (partial match)
   * @param {object} options - Additional options
   * @returns {Promise<T[]>}
   */
  async search(field, value, { limit = 50 } = {}) {
    const userId = await this.ensureAuth();

    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .ilike(field, `%${value}%`)
      .limit(limit);

    if (error) {
      console.error(`[BaseRepository.search] Error:`, error);
      throw error;
    }

    return data || [];
  }

  /**
   * Get records by date range
   * @param {string} startDate - Start date (ISO)
   * @param {string} endDate - End date (ISO)
   * @param {string} dateField - Field containing date (default: created_at)
   * @returns {Promise<T[]>}
   */
  async getByDateRange(startDate, endDate, dateField = 'created_at') {
    const userId = await this.ensureAuth();

    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .gte(dateField, startDate)
      .lte(dateField, endDate);

    if (error) {
      console.error(`[BaseRepository.getByDateRange] Error:`, error);
      throw error;
    }

    return data || [];
  }
}

module.exports = { BaseRepository };
