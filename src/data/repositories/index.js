/**
 * Q360 AI V2 — Repository Index
 * 
 * Central export for all repositories.
 * Provides a clean API for data access across the application.
 * 
 * @module Q360/Repositories
 * @batch 3
 */

const { BaseRepository } = require('./base-repository.js');

// Domain-specific repositories will be created here
// Each extends BaseRepository with domain-specific methods

/**
 * Create a sales repository with business-domain methods
 */
class SalesRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('mauzo', supabase, getUserIdFn);
  }

  /**
   * Get sales by month
   * @param {number} month - Month (0-11)
   * @param {number} year - Year
   * @returns {Promise<Array>}
   */
  async getByMonth(month, year) {
    const userId = await this.ensureAuth();
    const startDate = `${year}-${String(month + 1).padStart(2, '0')}-01`;
    const endDate = `${year}-${String(month + 1).padStart(2, '0')}-31`;

    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .gte('tarehe', startDate)
      .lte('tarehe', endDate)
      .order('tarehe', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get sales summary for a period
   * @param {string} startDate
   * @param {string} endDate
   * @returns {Promise<object>}
   */
  async getSummary(startDate, endDate) {
    const sales = await this.getByDateRange(startDate, endDate, 'tarehe');
    
    const totalSales = sales.reduce((sum, s) => sum + (s.jumla || 0), 0);
    const totalItems = sales.reduce((sum, s) => sum + (s.kiasi || 0), 0);
    const transactionCount = sales.length;
    
    // Calculate profit if cost_price available
    const totalCost = sales.reduce((sum, s) => {
      const cost = s.cost_price || 0;
      const qty = s.kiasi || 0;
      return sum + (cost * qty);
    }, 0);
    
    const profit = totalSales - totalCost;
    const margin = totalSales > 0 ? ((profit / totalSales) * 100) : 0;

    return {
      totalSales,
      totalItems,
      transactionCount,
      totalCost,
      profit,
      margin: parseFloat(margin.toFixed(2))
    };
  }
}

/**
 * Create a stock/products repository
 */
class StockRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('stock', supabase, getUserIdFn);
  }

  /**
   * Get low stock items
   * @param {number} threshold - Minimum quantity threshold
   * @returns {Promise<Array>}
   */
  async getLowStock(threshold = 10) {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .lt('kiasi', threshold)
      .order('kiasi', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get stock value summary
   * @returns {Promise<object>}
   */
  async getValueSummary() {
    const items = await this.getAll();
    
    const totalValue = items.reduce((sum, item) => {
      const buyValue = (item.bei_nunua || 0) * (item.kiasi || 0);
      const sellValue = (item.bei_uza || 0) * (item.kiasi || 0);
      return { buyValue, sellValue };
    }, { buyValue: 0, sellValue: 0 });

    const potentialProfit = totalValue.sellValue - totalValue.buyValue;

    return {
      totalItems: items.length,
      totalQuantity: items.reduce((sum, i) => sum + (i.kiasi || 0), 0),
      buyValue: totalValue.buyValue,
      sellValue: totalValue.sellValue,
      potentialProfit
    };
  }
}

/**
 * Create a debts repository
 */
class DebtsRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('madeni', supabase, getUserIdFn);
  }

  /**
   * Get outstanding debts
   * @returns {Promise<Array>}
   */
  async getOutstanding() {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .eq('imekwisha', false)
      .order('tarehe', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get debts summary
   * @returns {Promise<object>}
   */
  async getSummary() {
    const debts = await this.getAll();
    
    const incoming = debts.filter(d => d.aina === 'incoming');
    const outgoing = debts.filter(d => d.aina === 'outgoing');
    
    const totalIncoming = incoming.reduce((sum, d) => sum + (d.kiasi || 0), 0);
    const totalOutgoing = outgoing.reduce((sum, d) => sum + (d.kiasi || 0), 0);
    const paidIncoming = incoming.reduce((sum, d) => sum + (d.iliolipwa || 0), 0);
    const paidOutgoing = outgoing.reduce((sum, d) => sum + (d.iliolipwa || 0), 0);

    return {
      totalIncoming,
      totalOutgoing,
      netDebt: totalOutgoing - totalIncoming,
      outstandingIncoming: totalIncoming - paidIncoming,
      outstandingOutgoing: totalOutgoing - paidOutgoing,
      count: debts.length
    };
  }
}

/**
 * Create a personal finance repository
 */
class PersonalFinanceRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('personal_finance', supabase, getUserIdFn);
  }

  /**
   * Get transactions by month
   */
  async getByMonth(month, year) {
    const userId = await this.ensureAuth();
    const startDate = `${year}-${String(month + 1).padStart(2, '0')}-01`;
    const endDate = `${year}-${String(month + 1).padStart(2, '0')}-31`;

    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .gte('tarehe', startDate)
      .lte('tarehe', endDate)
      .order('tarehe', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get monthly summary
   */
  async getMonthlySummary(month, year) {
    const transactions = await this.getByMonth(month, year);
    
    const income = transactions
      .filter(t => t.aina === 'income')
      .reduce((sum, t) => sum + (t.kiasi || 0), 0);
    
    const expenses = transactions
      .filter(t => t.aina === 'expense')
      .reduce((sum, t) => sum + (t.kiasi || 0), 0);
    
    const savings = transactions
      .filter(t => t.aina === 'savings')
      .reduce((sum, t) => sum + (t.kiasi || 0), 0);

    return {
      income,
      expenses,
      savings,
      balance: income - expenses - savings,
      transactionCount: transactions.length
    };
  }
}

/**
 * Create a projects repository
 */
class ProjectsRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('projects', supabase, getUserIdFn);
  }

  /**
   * Get active projects
   */
  async getActive() {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('tarehe_mwisho', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get project with tasks
   * @param {string} projectId
   */
  async getWithTasks(projectId) {
    const project = await this.get(projectId);
    
    // Get tasks from project_tasks table
    const { data: tasks, error } = await this.supabase
      .from('project_tasks')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      ...project,
      tasks: tasks || []
    };
  }
}

/**
 * Create an employees repository
 */
class EmployeesRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('wafanyakazi', supabase, getUserIdFn);
  }

  /**
   * Get active employees
   */
  async getActive() {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .select('*')
      .eq('user_id', userId)
      .eq('active', true)
      .order('jina', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  /**
   * Get payroll summary for month
   */
  async getPayrollSummary(month, year) {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.supabase
      .from('mishahara')
      .select('*')
      .eq('user_id', userId)
      .eq('mwezi', month)
      .eq('mwaka', year);

    if (error) throw error;

    const total = data.reduce((sum, p) => sum + (p.jumla || 0), 0);
    const paid = data.filter(p => p.imelipwa).reduce((sum, p) => sum + (p.jumla || 0), 0);

    return {
      records: data || [],
      total,
      paid,
      pending: total - paid,
      employeeCount: data.length
    };
  }
}

/**
 * Create a conversations repository for AI chat
 */
class ConversationsRepository extends BaseRepository {
  constructor(supabase, getUserIdFn) {
    super('ai_conversations', supabase, getUserIdFn);
  }

  /**
   * Get recent conversations
   * @param {number} limit
   */
  async getRecent(limit = 50) {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .select('id, title, language, created_at, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }

  /**
   * Save a conversation
   * @param {Array} messages
   * @param {string|null} title
   */
  async save(messages, title = null) {
    const userId = await this.ensureAuth();
    
    const { data, error } = await this.table()
      .insert({
        user_id: userId,
        messages: JSON.stringify(messages),
        title: title || 'Mazungumzo',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

/**
 * Factory function to create all repositories
 * @param {object} supabase - Supabase client
 * @param {Function} getUserIdFn - Function to get user ID
 * @returns {object} All repositories
 */
function createRepositories(supabase, getUserIdFn) {
  return {
    sales: new SalesRepository(supabase, getUserIdFn),
    stock: new StockRepository(supabase, getUserIdFn),
    debts: new DebtsRepository(supabase, getUserIdFn),
    personalFinance: new PersonalFinanceRepository(supabase, getUserIdFn),
    projects: new ProjectsRepository(supabase, getUserIdFn),
    employees: new EmployeesRepository(supabase, getUserIdFn),
    conversations: new ConversationsRepository(supabase, getUserIdFn)
  };
}

module.exports = {
  BaseRepository,
  SalesRepository,
  StockRepository,
  DebtsRepository,
  PersonalFinanceRepository,
  ProjectsRepository,
  EmployeesRepository,
  ConversationsRepository,
  createRepositories
};
