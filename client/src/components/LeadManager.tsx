import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Users, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Eye,
  Download,
  MoreHorizontal,
  Clock,
  Calendar
} from 'lucide-react';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  createdAt: string;
  lastContact: string;
}

export function LeadManager() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // TODO: Replace with real data from API
  const leads: Lead[] = [
    {
      id: 1,
      name: 'Jan Kowalski',
      email: 'jan.kowalski@example.com',
      phone: '+48 123 456 789',
      company: 'Tech Solutions Sp. z o.o.',
      message: 'Interesuje mnie ubezpieczenie firmy',
      source: 'QR Code',
      status: 'new',
      createdAt: '2024-01-15 14:30',
      lastContact: '-'
    },
    {
      id: 2,
      name: 'Anna Nowak',
      email: 'anna.nowak@marketing.pl',
      phone: '+48 987 654 321',
      company: 'Marketing Pro',
      message: 'Potrzebuję ubezpieczenia OC dla zespołu',
      source: 'Profile View',
      status: 'contacted',
      createdAt: '2024-01-14 09:15',
      lastContact: '2024-01-14 15:20'
    },
    {
      id: 3,
      name: 'Marek Zieliński',
      email: 'marek@startup-x.com',
      phone: '+48 555 123 456',
      company: 'Startup X',
      message: 'Szukam kompleksowego ubezpieczenia dla startupu',
      source: 'Direct Link',
      status: 'qualified',
      createdAt: '2024-01-13 16:45',
      lastContact: '2024-01-15 10:30'
    },
    {
      id: 4,
      name: 'Ewa Wiśniewska',
      email: 'ewa.wisniewska@gmail.com',
      phone: '+48 111 222 333',
      company: 'Freelancer',
      message: 'Ubezpieczenie dla działalności gospodarczej',
      source: 'QR Code',
      status: 'converted',
      createdAt: '2024-01-10 11:20',
      lastContact: '2024-01-12 14:45'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500 hover:bg-blue-600';
      case 'contacted': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'qualified': return 'bg-purple-500 hover:bg-purple-600';
      case 'converted': return 'bg-green-500 hover:bg-green-600';
      case 'lost': return 'bg-red-500 hover:bg-red-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new': return 'Nowy';
      case 'contacted': return 'Skontaktowany';
      case 'qualified': return 'Zakwalifikowany';
      case 'converted': return 'Skonwertowany';
      case 'lost': return 'Stracony';
      default: return 'Nieznany';
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'QR Code': return '📱';
      case 'Profile View': return '👁️';
      case 'Direct Link': return '🔗';
      default: return '📧';
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleContactLead = (leadId: number, method: 'email' | 'phone') => {
    console.log(`Contacting lead ${leadId} via ${method}`);
    // TODO: Implement actual contact functionality
  };

  const handleStatusChange = (leadId: number, newStatus: string) => {
    console.log(`Changing lead ${leadId} status to ${newStatus}`);
    // TODO: Implement actual status update
  };

  const handleExport = () => {
    console.log('Exporting leads to CSV');
    // TODO: Implement CSV export
  };

  const statusCounts = {
    all: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    qualified: leads.filter(l => l.status === 'qualified').length,
    converted: leads.filter(l => l.status === 'converted').length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Zarządzanie leadami</h1>
          <p className="text-muted-foreground mt-1">
            Przeglądaj i zarządzaj kontaktami z Twojego profilu
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} data-testid="button-export-leads">
            <Download className="mr-2 h-4 w-4" />
            Eksportuj CSV
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="hover-elevate cursor-pointer" onClick={() => setStatusFilter('all')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold" data-testid="stat-all-leads">{statusCounts.all}</p>
                <p className="text-sm text-muted-foreground">Wszystkie</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate cursor-pointer" onClick={() => setStatusFilter('new')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <div>
                <p className="text-2xl font-bold" data-testid="stat-new-leads">{statusCounts.new}</p>
                <p className="text-sm text-muted-foreground">Nowe</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate cursor-pointer" onClick={() => setStatusFilter('contacted')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div>
                <p className="text-2xl font-bold" data-testid="stat-contacted-leads">{statusCounts.contacted}</p>
                <p className="text-sm text-muted-foreground">Skontaktowane</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate cursor-pointer" onClick={() => setStatusFilter('qualified')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <div>
                <p className="text-2xl font-bold" data-testid="stat-qualified-leads">{statusCounts.qualified}</p>
                <p className="text-sm text-muted-foreground">Zakwalifikowane</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate cursor-pointer" onClick={() => setStatusFilter('converted')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-2xl font-bold" data-testid="stat-converted-leads">{statusCounts.converted}</p>
                <p className="text-sm text-muted-foreground">Skonwertowane</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Szukaj po nazwie, e-mail lub firmie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-leads"
          />
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" data-testid="button-filter-status">
              <Filter className="mr-2 h-4 w-4" />
              Status: {statusFilter === 'all' ? 'Wszystkie' : getStatusText(statusFilter)}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setStatusFilter('all')}>Wszystkie</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter('new')}>Nowe</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter('contacted')}>Skontaktowane</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter('qualified')}>Zakwalifikowane</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter('converted')}>Skonwertowane</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStatusFilter('lost')}>Stracone</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista leadów ({filteredLeads.length})</CardTitle>
          <CardDescription>
            Sortowane według daty dodania (najnowsze pierwsze)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kontakt</TableHead>
                <TableHead>Firma</TableHead>
                <TableHead>Źródło</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data dodania</TableHead>
                <TableHead>Ostatni kontakt</TableHead>
                <TableHead className="w-[100px]">Akcje</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div>
                      <p className="font-medium" data-testid={`lead-name-${lead.id}`}>{lead.name}</p>
                      <p className="text-sm text-muted-foreground">{lead.email}</p>
                      <p className="text-sm text-muted-foreground">{lead.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{lead.company}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-[200px]" title={lead.message}>
                      {lead.message}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{getSourceIcon(lead.source)}</span>
                      <span className="text-sm">{lead.source}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className={`${getStatusColor(lead.status)} text-white border-0`}
                          data-testid={`status-${lead.id}`}
                        >
                          {getStatusText(lead.status)}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleStatusChange(lead.id, 'new')}>Nowy</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(lead.id, 'contacted')}>Skontaktowany</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(lead.id, 'qualified')}>Zakwalifikowany</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(lead.id, 'converted')}>Skonwertowany</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(lead.id, 'lost')}>Stracony</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {lead.createdAt}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {lead.lastContact}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" data-testid={`actions-${lead.id}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleContactLead(lead.id, 'email')}>
                          <Mail className="mr-2 h-4 w-4" />
                          Wyślij e-mail
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleContactLead(lead.id, 'phone')}>
                          <Phone className="mr-2 h-4 w-4" />
                          Zadzwoń
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Zobacz szczegóły
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}